const assert = require('assert');
const path = require('path');
const zlib = require('zlib');
const { execSync } = require('child_process');
const { getPlatformInfo, extractTarGz, extractZip, isValidVersion, verifyChecksum, sha256 } = require('./lib/binary.js');

console.log('Testing dbtools-cli installer package...');

// 1. Test platform detection
const info = getPlatformInfo();
assert(info.osName, 'osName should be defined');
assert(info.archName, 'archName should be defined');
assert(info.ext, 'ext should be defined');
assert(info.binName, 'binName should be defined');
console.log(`✓ Platform detected: ${info.osName} (${info.archName}) -> ${info.binName}`);

// 2. Test tar.gz extractor
function createMockTarGz(filename, content) {
  const header = Buffer.alloc(512, 0);
  header.write(filename, 0, 100, 'utf8');
  const sizeOctal = content.length.toString(8).padStart(11, '0') + ' ';
  header.write(sizeOctal, 124, 12, 'utf8');
  header[156] = 48; // '0' for normal file

  const contentPadded = Buffer.alloc(Math.ceil(content.length / 512) * 512, 0);
  Buffer.from(content).copy(contentPadded);

  const endBlock = Buffer.alloc(1024, 0);
  const tarBuf = Buffer.concat([header, contentPadded, endBlock]);
  return zlib.gzipSync(tarBuf);
}

const mockArchive = createMockTarGz('dbtools', 'binary-content-mock');
const extracted = extractTarGz(mockArchive, 'dbtools');
assert.strictEqual(extracted.toString(), 'binary-content-mock');
console.log('✓ extractTarGz successfully extracted binary from mock archive');

function createMockZip(filename, content) {
  const name = Buffer.from(filename, 'utf8');
  const data = Buffer.from(content, 'utf8');
  const compressed = zlib.deflateRawSync(data);

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(8, 8);
  local.writeUInt32LE(compressed.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(name.length, 26);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(8, 10);
  central.writeUInt32LE(compressed.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(name.length, 28);
  central.writeUInt32LE(0, 42);

  const centralOffset = local.length + name.length + compressed.length;
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(central.length + name.length, 12);
  end.writeUInt32LE(centralOffset, 16);

  return Buffer.concat([local, name, compressed, central, name, end]);
}

const mockZip = createMockZip('dbtools.exe', 'windows-binary-content-mock');
const extractedZip = extractZip(mockZip, 'dbtools.exe');
assert.strictEqual(extractedZip.toString(), 'windows-binary-content-mock');
console.log('✓ extractZip successfully extracted binary from mock archive');

// 3. Test version validation
assert(isValidVersion('1.2.3'), 'semver should be valid');
assert(!isValidVersion('../../evil'), 'path traversal should be invalid');
assert(!isValidVersion('1.2.3; rm -rf /'), 'command injection should be invalid');
assert(!isValidVersion(''), 'empty version should be invalid');
console.log('✓ Version validation passed');

// 4. Test checksum verification
const archiveName = 'dbtools_1.2.3_linux_amd64.tar.gz';
const goodChecksums = Buffer.from(`${sha256(mockArchive)}  ${archiveName}\n${'a'.repeat(64)}  other.tar.gz\n`);
verifyChecksum(mockArchive, goodChecksums, archiveName);
console.log('✓ Correct checksum accepted');

const badChecksums = Buffer.from(`${'b'.repeat(64)}  ${archiveName}\n`);
assert.throws(() => verifyChecksum(mockArchive, badChecksums, archiveName), /Checksum mismatch/,
  'mismatched checksum should throw');
const noEntry = Buffer.from(`${'b'.repeat(64)}  other.tar.gz\n`);
assert.throws(() => verifyChecksum(mockArchive, noEntry, archiveName), /No checksum found/,
  'missing checksum entry should throw');
console.log('✓ Checksum verification rejects bad/missing checksums');

// 5. Test CLI wrapper invocation with DBTOOLS_BINARY_PATH override
const projectRoot = path.join(__dirname, '..');
const localBin = path.join(projectRoot, 'bin', 'dbtools-local-test');
execSync(`go build -o "${localBin}" .`, { cwd: projectRoot });

const out = execSync(`node bin/dbtools.js --help`, {
  cwd: __dirname,
  env: {
    ...process.env,
    DBTOOLS_BINARY_PATH: localBin
  }
}).toString();

assert(out.includes('dbtools manages MSSQL/Postgres schema migrations'), 'CLI output should match dbtools help');
console.log('✓ bin/dbtools.js execution via DBTOOLS_BINARY_PATH passed');

// Clean up
try { require('fs').unlinkSync(localBin); } catch (_) {}

console.log('All npm package tests passed!');
