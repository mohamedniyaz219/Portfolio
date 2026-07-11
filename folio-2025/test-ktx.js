import fs from 'fs';
const data = fs.readFileSync('./static/lab/images/infinite-world.ktx');
const header = new Uint32Array(data.buffer, 0, 16);
// Check if it's a valid KTX2 file
console.log(Buffer.from(data.slice(1, 7)).toString() === 'KTX 20');
