import * as THREE from 'three/webgpu';

const tex1 = new THREE.Texture();
tex1.image = { width: 1, height: 1, data: new Uint8Array([255, 0, 0, 255]) };

const tex2 = new THREE.Texture();
tex2.image = { width: 1, height: 1, data: new Uint8Array([0, 255, 0, 255]) };

tex1.copy(tex2);
console.log(tex1.image.data[1] === 255); // true if copy works
