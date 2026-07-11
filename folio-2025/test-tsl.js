import * as THREE from 'three/webgpu';
import { texture, uv, Fn } from 'three/tsl';

const tex1 = new THREE.Texture();
const texNode = texture(tex1);
const myUv = uv();
const sampledNode = texNode.sample(myUv);
console.log(sampledNode.uvNode === myUv);
