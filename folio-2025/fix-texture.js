import * as THREE from 'three/webgpu';
import { texture, uv, Fn } from 'three/tsl';

const tex1 = new THREE.Texture();
const texNode = texture(tex1);
const colorNode = Fn(() => {
    return texture(texNode, uv()).rgb;
})();
console.log(colorNode !== undefined);
