const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const allowedTypes = [
  'image/jpeg',
  'image/png',
  'image/jpg',
  'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/zip',
  'application/x-zip-compressed',
  'text/csv'
];

// Ekstensi berbahaya (eksekusi & SVG/HTML berisiko XSS) ditolak secara eksplisit
const BLOCKED_EXTENSIONS = new Set([
  '.svg', '.svgz', '.exe', '.bat', '.cmd', '.sh', '.ps1', '.msi', '.dll',
  '.js', '.mjs', '.cjs', '.html', '.htm', '.xhtml', '.php', '.phtml',
  '.asp', '.aspx', '.jsp', '.xml'
]);

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

// Ekstensi berkas dokumen yang diizinkan untuk pusat unduhan
const documentExtensions = {
  'application/pdf': '.pdf',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
  'application/vnd.ms-excel': '.xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
  'application/vnd.ms-powerpoint': '.ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': '.pptx',
  'application/zip': '.zip',
  'application/x-zip-compressed': '.zip',
  'text/csv': '.csv'
};

const OFFICE_ZIP_MIMES = new Set([
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/zip',
  'application/x-zip-compressed'
]);

const OLE_MIMES = new Set([
  'application/msword',
  'application/vnd.ms-excel',
  'application/vnd.ms-powerpoint'
]);

const startsWithBytes = (buf, bytes) =>
  buf.length >= bytes.length && bytes.every((b, idx) => buf[idx] === b);

const hasSvgOrHtmlMarkup = (buf) => {
  const head = buf.subarray(0, Math.min(buf.length, 2048)).toString('utf8');
  return /<\s*(svg|script|html|iframe|!doctype\s+svg|!doctype\s+html)\b/i.test(head);
};

// Memverifikasi magic bytes isi berkas agar cocok dengan MIME dan bebas SVG/XSS
const isBufferValidForMime = (buffer, mimetype, ext) => {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) return false;
  if (hasSvgOrHtmlMarkup(buffer)) return false;

  if (mimetype === 'image/jpeg' || mimetype === 'image/jpg') {
    return startsWithBytes(buffer, [0xff, 0xd8, 0xff]);
  }
  if (mimetype === 'image/png') {
    return startsWithBytes(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  }
  if (mimetype === 'image/webp') {
    return (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (mimetype === 'application/pdf') {
    return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (OFFICE_ZIP_MIMES.has(mimetype)) {
    return (
      startsWithBytes(buffer, [0x50, 0x4b, 0x03, 0x04]) ||
      startsWithBytes(buffer, [0x50, 0x4b, 0x05, 0x06]) ||
      startsWithBytes(buffer, [0x50, 0x4b, 0x07, 0x08])
    );
  }
  if (OLE_MIMES.has(mimetype)) {
    return startsWithBytes(buffer, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
  }
  if (mimetype === 'text/csv') {
    return (!ext || ext === '.csv') && !buffer.includes(0x00);
  }
  return false;
};

// Menyaring jenis berkas dan ekstensi yang boleh diunggah
const fileFilter = (req, file, cb) => {
  const ext = path.extname(String(file.originalname || '')).toLowerCase();
  if (BLOCKED_EXTENSIONS.has(ext)) {
    return cb(new Error('Ekstensi berkas berisiko keamanan tidak diizinkan.'), false);
  }
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('Format file tidak didukung. Gunakan gambar, PDF, DOC, XLS, PPT, CSV, atau ZIP.'), false);
  }
  if (ext) {
    const isImage = String(file.mimetype || '').startsWith('image/');
    const expectedExt = documentExtensions[file.mimetype];
    if (isImage && !IMAGE_EXTENSIONS.has(ext)) {
      return cb(new Error('Ekstensi gambar tidak sesuai dengan format yang diunggah.'), false);
    }
    if (!isImage && expectedExt && ext !== expectedExt) {
      return cb(new Error('Ekstensi dokumen tidak sesuai dengan tipe berkas.'), false);
    }
  }
  return cb(null, true);
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter
});

// Menyimpan satu berkas ke disk setelah lolos verifikasi magic bytes
const saveFile = async (file, prefix = 'file') => {
  const ext = path.extname(String(file.originalname || '')).toLowerCase();
  if (!isBufferValidForMime(file.buffer, file.mimetype, ext)) {
    const err = new Error('Isi berkas tidak valid atau tidak sesuai dengan format yang diizinkan.');
    err.statusCode = 400;
    throw err;
  }

  const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

  // Berkas dokumen disimpan apa adanya agar tetap dapat dibuka oleh pengguna
  if (!String(file.mimetype || '').startsWith('image/')) {
    const extension = documentExtensions[file.mimetype] || '.bin';
    const filename = `${prefix}-${unique}${extension}`;
    await fs.promises.writeFile(path.join(uploadDir, filename), file.buffer);
    return { filename, fileUrl: `/uploads/${filename}` };
  }

  const filename = `${prefix}-${unique}.webp`;
  await sharp(file.buffer)
    .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(uploadDir, filename));

  return { filename, fileUrl: `/uploads/${filename}` };
};

// Memproses seluruh berkas hasil multer menjadi berkas fisik di direktori uploads
const processImage = async (req, res, next) => {
  try {
    if (req.file?.buffer?.length) {
      Object.assign(req.file, await saveFile(req.file, 'img'));
    } else if (req.file) {
      req.file = undefined;
    }

    if (req.files) {
      for (const fieldName of Object.keys(req.files)) {
        const validFiles = [];

        for (const file of req.files[fieldName]) {
          if (!file.buffer?.length) continue;
          Object.assign(file, await saveFile(file, fieldName));
          validFiles.push(file);
        }

        if (validFiles.length) req.files[fieldName] = validFiles;
        else delete req.files[fieldName];
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};

// Menghapus berkas fisik berdasarkan nama atau path tersimpan
const deleteFile = (filename) => {
  if (!filename) return;
  const cleanFilename = path.basename(String(filename).replace(/^\/?uploads\//, ''));
  if (!cleanFilename) return;
  const filePath = path.join(uploadDir, cleanFilename);

  fs.unlink(filePath, (err) => {
    if (err && err.code !== 'ENOENT') {
      console.error(`Gagal menghapus file ${cleanFilename}:`, err.message);
    }
  });
};

module.exports = {
  upload,
  processImage,
  deleteFile,
  single: (fieldname) => [upload.single(fieldname), processImage],
  fields: (fieldsArray) => [upload.fields(fieldsArray), processImage]
};
