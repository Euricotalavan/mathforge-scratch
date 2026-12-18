'use strict';
// Each download is assembled in the browser from this directory only.
const FontPack = (() => {
  const enc = new TextEncoder();
  const crcTable = Uint32Array.from({length: 256}, (_, n) => {
    for (let j = 0; j < 8; j++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
    return n >>> 0;
  });
  function crc32(bytes) {
    let x = 0xffffffff;
    for (let i = 0; i < bytes.length; ++i) x = crcTable[(x ^ bytes[i]) & 255] ^ (x >>> 8);
    return (x ^ 0xffffffff) >>> 0;
  }
  // Standard ZIP with uncompressed entries, UTF-8 file names and CRC-32.
  class Archive {
    constructor() { this.files = []; this.directory = []; this.offset = 0; this.count = 0; }
    add(path, data) {
      const name = enc.encode(path), head = new Uint8Array(30 + name.length);
      const view = new DataView(head.buffer);
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 0x800, true);
      const date = new Date();
      view.setUint16(10, (date.getHours()<<11) | (date.getMinutes()<<5) | (date.getSeconds()>>1), true);
      view.setUint16(12, ((date.getFullYear()-1980)<<9) | ((date.getMonth()+1)<<5) | date.getDate(), true);
      view.setUint32(14, crc32(data), true);
      view.setUint32(18, data.length, true);
      view.setUint32(22, data.length, true);
      view.setUint16(26, name.length, true);
      head.set(name, 30);
      const central = new Uint8Array(46 + name.length), cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      central.set(head.subarray(4, 30), 6);
      cv.setUint32(42, this.offset, true);
      central.set(name, 46);
      this.directory.push(central);
      this.files.push(new Blob([head, data]));
      this.offset += head.length + data.length;
      this.count++;
    }
    finish() {
      const end = new DataView(new ArrayBuffer(22));
      end.setUint32(0, 0x06054b50, true);
      end.setUint16(8, this.count, true);
      end.setUint16(10, this.count, true);
      end.setUint32(12, this.directory.reduce((n, d) => n+d.length, 0), true);
      end.setUint32(16, this.offset, true);
      return new Blob([...this.files, ...this.directory, end], {type: 'application/zip'});
    }
  }
  async function get(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(path + ' · HTTP ' + response.status);
    return new Uint8Array(await response.arrayBuffer());
  }
  async function read(family, file) {
    const folder = family.group + '/' + family.id + '/';
    const chunks = await Promise.all((file.parts || [file.name]).map(n => get(folder + encodeURIComponent(n))));
    const bytes = chunks.length === 1 ? chunks[0] : new Uint8Array(await new Blob(chunks).arrayBuffer());
    if (bytes.length !== file.bytes) throw new Error('檔案大小不符 · ' + file.name);
    if (!globalThis.crypto?.subtle) throw new Error('請使用 HTTPS 或 localhost 開啟字體選集。');
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    const hex = Array.from(hash, x => x.toString(16).padStart(2,'0')).join('');
    if (hex !== file.sha256) throw new Error('內容與目錄紀錄不符 · ' + file.name);
    return bytes;
  }
  async function pack(families, progress, english = false) {
    const zip = new Archive(), all = families.length > 1;
    const root = (all ? (english ? 'MathForge-English' : 'MathForge-Fonts') : families[0].id) + '/';
    const manifest = [];
    for (const [i,f] of families.entries()) {
      const prefix = all ? f.group + '/' + f.id + '/' : '';
      progress(i+1, families.length, f.title);
      const files = [...f.faces, ...f.notices];
      const contents = await Promise.all(files.map(item => read(f, item)));
      for (const [j,file] of files.entries()) {
        zip.add(root + prefix + file.name, contents[j]);
        manifest.push([file.sha256, prefix + file.name]);
      }
    }
    zip.add(root + 'SHA256SUMS', enc.encode(manifest.map(x => x.join('  ')).join('\n') + '\n'));
    const record = {license: 'OFL-1.1', families};
    zip.add(root + 'sources.json', enc.encode(JSON.stringify(record, (k,v) => k === 'parts' ? undefined : v, 2) + '\n'));
    if (all && !english) for (const path of ['sample.tex','sample.pdf']) zip.add(root + path, await get(path));
    if (all) zip.add(root + 'English-Type.pdf', await get('English-Type.pdf'));
    return zip.finish();
  }
  return {read, pack};
})();
