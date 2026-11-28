// Minimal store-only (uncompressed) ZIP writer: enough to bundle a theme's
// two text files into one download without a dependency.

const CRC_TABLE = (() => {
	const table = new Uint32Array(256);

	for (let n = 0; n < 256; n++) {
		let c = n;

		for (let k = 0; k < 8; k++) {
			c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
		}

		table[n] = c >>> 0;
	}

	return table;
})();

function crc32(bytes: Uint8Array) {
	let crc = 0xffffffff;

	for (const byte of bytes) {
		crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
	}

	return (crc ^ 0xffffffff) >>> 0;
}

interface FileEntry {
	path: string;
	data: Uint8Array;
}

export function zip(files: FileEntry[]): Uint8Array<ArrayBuffer> {
	const encoder = new TextEncoder();

	const local: Uint8Array[] = [];
	const central: Uint8Array[] = [];

	let offset = 0;

	for (const file of files) {
		const name = encoder.encode(file.path);
		const crc = crc32(file.data);
		const size = file.data.length;

		const header = new Uint8Array(30 + name.length);
		const h = new DataView(header.buffer);

		h.setUint32(0, 0x04034b50, true);
		h.setUint16(4, 20, true);
		h.setUint16(6, 0x0800, true); // UTF-8 names
		h.setUint16(8, 0, true); // stored
		h.setUint16(10, 0, true);
		h.setUint16(12, 0x21, true); // 1980-01-01
		h.setUint32(14, crc, true);
		h.setUint32(18, size, true);
		h.setUint32(22, size, true);
		h.setUint16(26, name.length, true);

		header.set(name, 30);

		const entry = new Uint8Array(46 + name.length);
		const e = new DataView(entry.buffer);

		e.setUint32(0, 0x02014b50, true);
		e.setUint16(4, 20, true);
		e.setUint16(6, 20, true);
		e.setUint16(8, 0x0800, true);
		e.setUint16(10, 0, true);
		e.setUint16(12, 0, true);
		e.setUint16(14, 0x21, true);
		e.setUint32(16, crc, true);
		e.setUint32(20, size, true);
		e.setUint32(24, size, true);
		e.setUint16(28, name.length, true);
		e.setUint32(42, offset, true);

		entry.set(name, 46);

		local.push(header, file.data);
		central.push(entry);

		offset += header.length + size;
	}

	const centralSize = central.reduce((sum, part) => sum + part.length, 0);

	const end = new Uint8Array(22);
	const d = new DataView(end.buffer);

	d.setUint32(0, 0x06054b50, true);
	d.setUint16(8, files.length, true);
	d.setUint16(10, files.length, true);
	d.setUint32(12, centralSize, true);
	d.setUint32(16, offset, true);

	const parts = [...local, ...central, end];
	const out = new Uint8Array(new ArrayBuffer(parts.reduce((sum, part) => sum + part.length, 0)));

	let at = 0;

	for (const part of parts) {
		out.set(part, at);
		at += part.length;
	}

	return out;
}
