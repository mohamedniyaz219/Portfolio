import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';

const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
        'draco3d.decoder': await draco3d.createDecoderModule(),
        'draco3d.encoder': await draco3d.createEncoderModule(),
    });

const doc = await io.read('./static/areas/areas-compressed.glb');
const root = doc.getRoot();

// Find the landing node
for (const node of root.listNodes()) {
    if (node.getName() === 'landing') {
        console.log('=== LANDING node children ===');
        for (const child of node.listChildren()) {
            const name = child.getName();
            const mesh = child.getMesh();
            const pos = child.getTranslation();
            const rot = child.getRotation();
            console.log(`  ${name}${mesh ? ' [mesh: ' + mesh.getName() + ']' : ''}`);
            console.log(`    pos: [${pos.map(v => v.toFixed(3)).join(', ')}]`);
            console.log(`    rot: [${rot.map(v => v.toFixed(3)).join(', ')}]`);
            
            // Show children of this node too
            for (const grandchild of child.listChildren()) {
                const gcName = grandchild.getName();
                const gcMesh = grandchild.getMesh();
                const gcPos = grandchild.getTranslation();
                const gcScale = grandchild.getScale();
                console.log(`    └─ ${gcName}${gcMesh ? ' [mesh: ' + gcMesh.getName() + ']' : ''}`);
                console.log(`       pos: [${gcPos.map(v => v.toFixed(3)).join(', ')}]`);
                console.log(`       scale: [${gcScale.map(v => v.toFixed(3)).join(', ')}]`);
            }
        }
    }
}

// Count how many refLetters there are
console.log('\n=== All refLetters nodes ===');
let letterCount = 0;
for (const node of root.listNodes()) {
    const name = node.getName();
    if (name && name.match(/^refLetters/i)) {
        letterCount++;
        const mesh = node.getMesh();
        const pos = node.getTranslation();
        const rot = node.getRotation();
        const parent = node.listParents().find(p => p.getName && p.getName());
        console.log(`  ${name}${mesh ? ' [mesh: ' + mesh.getName() + ']' : ''}`);
        console.log(`    parent: ${parent ? parent.getName() : 'none'}`);
        console.log(`    pos: [${pos.map(v => v.toFixed(3)).join(', ')}]`);
        console.log(`    rot: [${rot.map(v => v.toFixed(3)).join(', ')}]`);
        
        for (const child of node.listChildren()) {
            const cName = child.getName();
            const cMesh = child.getMesh();
            const cPos = child.getTranslation();
            const cScale = child.getScale();
            console.log(`    └─ ${cName}${cMesh ? ' [mesh: ' + cMesh.getName() + ']' : ''}`);
            console.log(`       pos: [${cPos.map(v => v.toFixed(3)).join(', ')}], scale: [${cScale.map(v => v.toFixed(3)).join(', ')}]`);
        }
    }
}
console.log(`\nTotal letters: ${letterCount}`);
