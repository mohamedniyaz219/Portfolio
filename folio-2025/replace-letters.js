// Replace BRUNO SIMON letters with MOHAMED NIYAZ using Three.js directly
// This avoids glTF-transform's read/write cycle which corrupts trimesh data

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import fs from 'fs';
import path from 'path';

const TEXT = 'MOHAMED NIYAZ';

// Load font
console.log('Loading font...');
const fontData = await fetch('https://cdn.jsdelivr.net/npm/three@0.176.0/examples/fonts/helvetiker_bold.typeface.json').then(r => r.json());
const font = new FontLoader().parse(fontData);

// Load the GLB file
console.log('Loading areas.glb...');
const glbBuffer = fs.readFileSync('./static/areas/areas.glb');
const arrayBuffer = glbBuffer.buffer.slice(glbBuffer.byteOffset, glbBuffer.byteOffset + glbBuffer.byteLength);

const loader = new GLTFLoader();

// Set up Draco decoder
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.176.0/examples/jsm/libs/draco/');
loader.setDRACOLoader(dracoLoader);

const gltf = await new Promise((resolve, reject) => {
    loader.parse(arrayBuffer, '', resolve, reject);
});

console.log('GLB loaded successfully');

// Find the landing node
let landingNode = null;
gltf.scene.traverse((child) => {
    if (child.name === 'landing') {
        landingNode = child;
    }
});

if (!landingNode) {
    console.error('Landing node not found!');
    process.exit(1);
}

// Find old letter nodes
const oldLetterNodes = [];
landingNode.traverse((child) => {
    if (child.name && child.name.match(/^refLettersPhysicalDynamic/)) {
        oldLetterNodes.push(child);
    }
});

// Filter to only direct children (not nested cuboids, etc.)
const directLetterNodes = oldLetterNodes.filter(n => {
    let parent = n.parent;
    // Walk up: if any parent between this node and landing is also a refLetters node, skip
    while (parent && parent !== landingNode) {
        if (parent.name && parent.name.match(/^refLettersPhysicalDynamic/)) return false;
        parent = parent.parent;
    }
    return true;
});

console.log(`Found ${directLetterNodes.length} letter nodes`);

// Extract positioning info
const firstPos = directLetterNodes[0].position.clone();
const lastPos = directLetterNodes[directLetterNodes.length - 1].position.clone();
const commonRot = directLetterNodes[0].quaternion.clone();
const commonY = firstPos.y;

const dir = new THREE.Vector3().subVectors(lastPos, firstPos);
const totalSpan = dir.length();
dir.normalize();

console.log(`Span: ${totalSpan.toFixed(2)}, Y: ${commonY.toFixed(3)}`);

// Get the palette material from the first old letter
let paletteMaterial = null;
for (const node of directLetterNodes) {
    node.traverse((child) => {
        if (child.isMesh && child.material) {
            paletteMaterial = child.material;
        }
    });
    if (paletteMaterial) break;
}
console.log(`Material: ${paletteMaterial ? paletteMaterial.name || 'found' : 'not found'}`);

// Remove old letter nodes from landing
for (const node of directLetterNodes) {
    node.removeFromParent();
}
console.log('Removed old letters');

// Generate new letter meshes
const allLetters = TEXT.split('').filter(c => c !== ' ');
const letterMeshes = [];

for (const letter of allLetters) {
    const geo = new TextGeometry(letter, {
        font: font,
        size: 1.0,
        depth: 0.4,
        curveSegments: 3,
        bevelEnabled: false,
    });
    geo.computeBoundingBox();
    geo.center();
    
    const bb = geo.boundingBox;
    letterMeshes.push({
        letter,
        geometry: geo,
        width: bb.max.x - bb.min.x,
        height: bb.max.y - bb.min.y,
        depth: bb.max.z - bb.min.z,
    });
}

// Calculate positions
const spaceWidth = 1.5;
const letterSpacing = 0.3;
const textChars = TEXT.split('');
const letterPositions = [];
let totalWidth = 0;
let lIdx = 0;

for (const char of textChars) {
    if (char === ' ') {
        totalWidth += spaceWidth;
        continue;
    }
    const info = letterMeshes[lIdx];
    letterPositions.push({
        idx: lIdx,
        offset: totalWidth + info.width / 2,
        ...info,
    });
    totalWidth += info.width + letterSpacing;
    lIdx++;
}

const scale = totalSpan / totalWidth;
console.log(`Scale: ${scale.toFixed(3)}`);

// Create new letter nodes and add to landing
for (let i = 0; i < letterPositions.length; i++) {
    const lp = letterPositions[i];
    const nodeNum = String(10 + i).padStart(3, '0');
    const nodeName = `refLettersPhysicalDynamic.${nodeNum}`;
    
    const t = lp.offset * scale;
    const pos = firstPos.clone().add(dir.clone().multiplyScalar(t));
    pos.y = commonY;
    
    // Create letter mesh
    const mesh = new THREE.Mesh(lp.geometry, paletteMaterial || new THREE.MeshStandardMaterial({ color: 0xffffff }));
    mesh.name = `NiyazText.${i}`;
    
    // Create parent group (the "refLettersPhysicalDynamic" node)
    const group = new THREE.Group();
    group.name = nodeName;
    group.position.copy(pos);
    group.quaternion.copy(commonRot);
    
    // Add letter mesh as child
    group.add(mesh);
    
    // Create cuboid child (empty object with just scale, no mesh)
    const cuboid = new THREE.Object3D();
    cuboid.name = `cuboid.${300 + i}`;
    cuboid.scale.set(lp.width * scale, 1.450, 0.442);
    group.add(cuboid);
    
    // Add to landing
    landingNode.add(group);
    
    console.log(`Created ${nodeName} "${lp.letter}" at [${pos.x.toFixed(3)}, ${pos.y.toFixed(3)}, ${pos.z.toFixed(3)}]`);
}

// Export back to GLB
console.log('Exporting...');
const exporter = new GLTFExporter();
const glbResult = await new Promise((resolve, reject) => {
    exporter.parse(gltf.scene, resolve, reject, { binary: true });
});

// Save
const outputBuffer = Buffer.from(glbResult);
fs.writeFileSync('./static/areas/areas.glb', outputBuffer);
console.log(`Saved areas.glb (${(outputBuffer.length / 1024 / 1024).toFixed(2)} MB)`);
console.log('Done! Run "npm run compress" to finalize.');
