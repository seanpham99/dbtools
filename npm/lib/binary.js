const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const crypto = require('crypto');
const zlib = require('zlib');

const pkg = require('../package.json');

const REPO = 'seanpham99/dbtools';
const VERSION_RE = /^\d+\.\d+\.\d+$/;

function getPlatformInfo() {
  const platform = process.platform;
  const arch = process.arch;

  let osName = '';
  if (platform === 'linux') {
    osName = 'linux';
  } else if (platform === 'darwin') {
    osName = 'darwin';
  } else if (platform === 'win32') {
    osName = 'windows';
  } else {
    throw new Error(`Unsupported OS: ${platform}`);
  }

  let archName = '';
  if (arch === 'x64') {
    archName = 'amd64';
  } else if (arch === 'arm64') {
    archName = 'arm64';
  } else {
    throw new Error(`Unsupported architecture: ${arch}`);
  }

  const ext = platform === 'win32' ? 'zip' : 'tar.gz';
  const binName = platform === 'win32' ? 'dbtools.exe' : 'dbtools';

  return { osName, archName, ext, binName, platform };
}

function getCacheDir(version) {
  if (!VERSION_RE.test(version)) {
    throw new Error(`Invalid dbtools version: ${JSON.stringify(version)}`);
  }
  const base = process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache');
  return path.join(base, 'dbtools', `v${version}`);
}

function isValidVersion(version) {
  return VERSION_RE.test(version);
}

// HTTPS only: a redirect to any non-https URL is refused, so a MITM cannot
// downgrade the download to plaintext.
function downloadFile(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'dbtools-npx-installer' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        if (!res.headers.location.startsWith('https://')) {
          res.resume();
          return reject(new Error(`Refusing non-HTTPS redirect to ${res.headers.location}`));
        }
        return downloadFile(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: HTTP ${res.statusCode}`));
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

// checksums.txt is goreleaser's "<sha256>  <filename>" listing for the release.
// Verification fails closed: no checksum entry or a mismatch aborts the install.
function verifyChecksum(buffer, checksumsTxt, archiveName) {
  const lines = checksumsTxt.toString('utf8').split('\n');
  for (const line of lines) {
    const match = line.match(/^([0-9a-fA-F]{64})\s+\*?(.+)$/);
    if (!match) continue;
    if (path.basename(match[2].trim()) === archiveName) {
      const expected = match[1].toLowerCase();
      const actual = sha256(buffer);
      if (actual !== expected) {
        throw new Error(`Checksum mismatch for ${archiveName}: expected ${expected}, got ${actual}`);
      }
      return;
    }
  }
  throw new Error(`No checksum found for ${archiveName} in checksums.txt`);
}

function extractTarGz(buffer, targetBinaryName) {
  const uncompressed = zlib.gunzipSync(buffer);
  let offset = 0;

  while (offset < uncompressed.length) {
    const header = uncompressed.subarray(offset, offset + 512);
    if (header.every((b) => b === 0)) {
      break;
    }

    // Name is 100 bytes null-terminated
    let nameEnd = 0;
    while (nameEnd < 100 && header[nameEnd] !== 0) {
      nameEnd++;
    }
    const name = header.subarray(0, nameEnd).toString('utf8');

    // Size is 12 bytes octal string at offset 124
    const sizeStr = header.subarray(124, 136).toString('utf8').trim().replace(/\0/g, '');
    const size = parseInt(sizeStr, 8) || 0;

    offset += 512;
    const fileData = uncompressed.subarray(offset, offset + size);

    if (name === targetBinaryName || path.basename(name) === targetBinaryName) {
      return fileData;
    }

    // Tar blocks are padded to 512 bytes
    offset += Math.ceil(size / 512) * 512;
  }

  throw new Error(`Binary ${targetBinaryName} not found in archive`);
}

function assertZipRange(buffer, offset, length, what) {
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length) || offset < 0 || length < 0 || offset + length > buffer.length) {
    throw new Error(`Corrupt zip archive: truncated ${what}`);
  }
}

function zipBaseName(name) {
  return name.split(/[\\/]/).pop();
}

function endOfCentralDirectory(buffer) {
  if (buffer.length < 22) {
    throw new Error('Corrupt zip archive: too short');
  }
  const minOffset = Math.max(0, buffer.length - 22 - 0xffff);
  for (let offset = buffer.length - 22; offset >= minOffset; offset--) {
    if (buffer.readUInt32LE(offset) === 0x06054b50) {
      return offset;
    }
  }
  throw new Error('Corrupt zip archive: end of central directory not found');
}

// ZIP extraction is implemented here rather than delegated to PowerShell:
// Expand-Archive is not part of Windows itself, and its behavior depends on
// which PowerShell/.NET installation is present. The archive is already
// verified against checksums.txt before this parser sees it, and only the
// release binary is extracted — archive member paths are never written to
// the filesystem.
function extractZip(buffer, targetBinaryName) {
  const eocdOffset = endOfCentralDirectory(buffer);
  const entryCount = buffer.readUInt16LE(eocdOffset + 10);
  const centralSize = buffer.readUInt32LE(eocdOffset + 12);
  const centralOffset = buffer.readUInt32LE(eocdOffset + 16);
  if (entryCount === 0xffff || centralSize === 0xffffffff || centralOffset === 0xffffffff) {
    throw new Error('Unsupported zip archive: ZIP64 format');
  }
  assertZipRange(buffer, centralOffset, centralSize, 'central directory');

  let selected = null;
  let offset = centralOffset;
  const centralEnd = centralOffset + centralSize;
  for (let i = 0; i < entryCount; i++) {
    if (offset + 46 > centralEnd) {
      throw new Error('Corrupt zip archive: truncated central directory entry');
    }
    if (buffer.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error('Corrupt zip archive: invalid central directory entry');
    }

    const compression = buffer.readUInt16LE(offset + 10);
    const compressedSize = buffer.readUInt32LE(offset + 20);
    const uncompressedSize = buffer.readUInt32LE(offset + 24);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    const localHeaderOffset = buffer.readUInt32LE(offset + 42);
    const nameStart = offset + 46;
    const nameEnd = nameStart + nameLength;
    if (nameEnd + extraLength + commentLength > centralEnd) {
      throw new Error('Corrupt zip archive: truncated central directory name');
    }
    const name = buffer.subarray(nameStart, nameEnd).toString('utf8');

    if (!selected && (name === targetBinaryName || zipBaseName(name) === targetBinaryName)) {
      if (compressedSize === 0xffffffff || uncompressedSize === 0xffffffff || localHeaderOffset === 0xffffffff) {
        throw new Error('Unsupported zip archive: ZIP64 entry');
      }
      selected = { name, compression, compressedSize, uncompressedSize, localHeaderOffset };
    }
    offset = nameEnd + extraLength + commentLength;
  }

  if (!selected) {
    throw new Error(`Binary ${targetBinaryName} not found in archive`);
  }

  assertZipRange(buffer, selected.localHeaderOffset, 30, 'local file header');
  if (buffer.readUInt32LE(selected.localHeaderOffset) !== 0x04034b50) {
    throw new Error('Corrupt zip archive: invalid local file header');
  }
  const localNameLength = buffer.readUInt16LE(selected.localHeaderOffset + 26);
  const localExtraLength = buffer.readUInt16LE(selected.localHeaderOffset + 28);
  const dataOffset = selected.localHeaderOffset + 30 + localNameLength + localExtraLength;
  assertZipRange(buffer, dataOffset, selected.compressedSize, `compressed data for ${selected.name}`);
  const compressed = buffer.subarray(dataOffset, dataOffset + selected.compressedSize);

  let data;
  if (selected.compression === 0) {
    data = compressed;
  } else if (selected.compression === 8) {
    try {
      data = zlib.inflateRawSync(compressed);
    } catch (err) {
      throw new Error(`Corrupt zip archive: cannot inflate ${selected.name}: ${err.message}`);
    }
  } else {
    throw new Error(`Unsupported zip compression method ${selected.compression} for ${selected.name}`);
  }
  if (data.length !== selected.uncompressedSize) {
    throw new Error(`Corrupt zip archive: ${selected.name} expanded to ${data.length} bytes, want ${selected.uncompressedSize}`);
  }
  return data;
}

// Atomic install: write to a unique temp file next to the target (PID +
// random suffix, so concurrent installs of the same version never share a
// path), then rename so a partial download never becomes the cached
// executable. The temp file is removed if anything before the rename fails.
function installBinary(binData, cachedBin, platform) {
  const tempBin = `${cachedBin}.${process.pid}.${crypto.randomBytes(8).toString('hex')}.tmp`;
  try {
    fs.writeFileSync(tempBin, binData);
    if (platform !== 'win32') {
      fs.chmodSync(tempBin, 0o755);
    }
    fs.renameSync(tempBin, cachedBin);
  } finally {
    try { fs.unlinkSync(tempBin); } catch (_) {}
  }
}

async function getBinaryPath() {
  if (process.env.DBTOOLS_BINARY_PATH && fs.existsSync(process.env.DBTOOLS_BINARY_PATH)) {
    return process.env.DBTOOLS_BINARY_PATH;
  }

  const version = process.env.DBTOOLS_VERSION || pkg.binaryVersion || pkg.version;
  const { osName, archName, ext, binName, platform } = getPlatformInfo();

  const cacheDir = getCacheDir(version);
  const cachedBin = path.join(cacheDir, binName);

  if (fs.existsSync(cachedBin)) {
    return cachedBin;
  }

  fs.mkdirSync(cacheDir, { recursive: true });

  const archiveName = `dbtools_${version}_${osName}_${archName}.${ext}`;
  const releaseBase = `https://github.com/${REPO}/releases/download/v${version}`;
  const downloadUrl = `${releaseBase}/${archiveName}`;

  process.stderr.write(`Downloading dbtools v${version} for ${osName}/${archName}...\n`);
  const archiveBuf = await downloadFile(downloadUrl);

  const checksumsTxt = await downloadFile(`${releaseBase}/checksums.txt`);
  verifyChecksum(archiveBuf, checksumsTxt, archiveName);

  const binData = ext === 'tar.gz'
    ? extractTarGz(archiveBuf, binName)
    : extractZip(archiveBuf, binName);
  installBinary(binData, cachedBin, platform);

  return cachedBin;
}

module.exports = {
  getBinaryPath,
  getPlatformInfo,
  extractTarGz,
  extractZip,
  isValidVersion,
  verifyChecksum,
  sha256,
  downloadFile
};
