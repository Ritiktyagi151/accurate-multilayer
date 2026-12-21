import * as THREE from 'three';
import { BoardGrade } from '../data/companyData';
import { createPaperAlbedoTexture, createPaperBumpTexture } from './boardTextures';

export type VisualizerMode = 'sheet' | 'box' | 'coaster';

export interface BuiltBoardAssembly {
  group: THREE.Group;
  /** Individual ply meshes/groups ordered from bottom to top for smooth exploded animation */
  plies: {
    object: THREE.Object3D;
    baseY: number;
    explodeOffset: number;
    scaleWithThickness: boolean;
  }[];
  dispose: () => void;
}

function createRoundedRectShape(width: number, depth: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -depth / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + depth - radius);
  shape.quadraticCurveTo(x + width, y + depth, x + width - radius, y + depth);
  shape.lineTo(x + radius, y + depth);
  shape.quadraticCurveTo(x, y + depth, x, y + depth - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

function createBeveledPlateGeometry(
  width: number,
  depth: number,
  thickness: number,
  cornerRadius = 0.04,
  bevelSize = 0.01,
): THREE.BufferGeometry {
  const shape = createRoundedRectShape(width, depth, cornerRadius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: Math.min(bevelSize, thickness * 0.25),
    bevelSize: bevelSize,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a composite 5-to-6 part multilayer rigid board, luxury box cutaway, or coaster stack.
 */
export function buildBoardAssembly(
  grade: BoardGrade,
  mode: VisualizerMode,
  maxAnisotropy: number,
  isSoftwareGl: boolean,
): BuiltBoardAssembly {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const plies: BuiltBoardAssembly['plies'] = [];

  const bumpMap = createPaperBumpTexture(maxAnisotropy, 212);
  disposables.push(bumpMap);

  const topMap = createPaperAlbedoTexture(grade.layers.topColor, 1800, maxAnisotropy, 11);
  const coreMap = createPaperAlbedoTexture(grade.layers.coreColor, 3200, maxAnisotropy, 29);
  const bottomMap = createPaperAlbedoTexture(grade.layers.bottomColor, 1800, maxAnisotropy, 47);
  disposables.push(topMap, coreMap, bottomMap);

  const topMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: topMap,
    bumpMap,
    bumpScale: grade.layers.hasPeBarrier ? 0.002 : 0.008,
    roughness: grade.layers.topRoughness,
    metalness: 0.02,
    clearcoat: grade.layers.hasPeBarrier ? 0.85 : 0.0,
    clearcoatRoughness: grade.layers.hasPeBarrier ? 0.14 : 0.5,
  });

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: coreMap,
    bumpMap,
    bumpScale: 0.015,
    roughness: grade.layers.coreRoughness,
    metalness: 0.0,
  });

  const adhesiveMat = new THREE.MeshStandardMaterial({
    color: 0xd6cfc2,
    roughness: 0.42,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
  });

  const bottomMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: bottomMap,
    bumpMap,
    bumpScale: 0.009,
    roughness: grade.layers.bottomRoughness,
    metalness: 0.0,
  });

  disposables.push(topMat, coreMat, adhesiveMat, bottomMat);

  if (mode === 'coaster' || (mode === 'sheet' && grade.layers.isCoaster)) {
    // Precision Die-Cut Coaster Stack (3 coasters: round + rounded-square showcase)
    const coasterShapeRadius = 1.15;
    const cylGeo = new THREE.CylinderGeometry(coasterShapeRadius, coasterShapeRadius, 0.14, 48, 1);
    const rimGeo = new THREE.TorusGeometry(coasterShapeRadius * 0.76, 0.018, 12, 48);
    rimGeo.rotateX(Math.PI / 2);

    const sqGeo = createBeveledPlateGeometry(2.15, 2.15, 0.14, 0.24, 0.015);
    disposables.push(cylGeo, rimGeo, sqGeo);

    // Bottom square coaster
    const c1 = new THREE.Mesh(sqGeo, bottomMat);
    c1.position.set(-0.35, 0.08, 0.25);
    c1.rotation.y = 0.14;
    c1.castShadow = !isSoftwareGl;
    c1.receiveShadow = true;
    group.add(c1);
    plies.push({ object: c1, baseY: 0.08, explodeOffset: -0.45, scaleWithThickness: true });

    // Middle core coaster (cross-section showcase)
    const c2 = new THREE.Mesh(sqGeo, coreMat);
    c2.position.set(0.25, 0.25, -0.15);
    c2.rotation.y = -0.18;
    c2.castShadow = !isSoftwareGl;
    c2.receiveShadow = true;
    group.add(c2);
    plies.push({ object: c2, baseY: 0.25, explodeOffset: 0.0, scaleWithThickness: true });

    // Top round coaster assembly with embossed ring
    const topCoasterGroup = new THREE.Group();
    const c3Base = new THREE.Mesh(cylGeo, topMat);
    c3Base.castShadow = !isSoftwareGl;
    c3Base.receiveShadow = true;
    const c3Rim = new THREE.Mesh(rimGeo, adhesiveMat);
    c3Rim.position.y = 0.068;
    topCoasterGroup.add(c3Base, c3Rim);
    topCoasterGroup.position.set(0.0, 0.44, 0.0);
    group.add(topCoasterGroup);
    plies.push({ object: topCoasterGroup, baseY: 0.44, explodeOffset: 0.55, scaleWithThickness: true });
  } else if (mode === 'box') {
    // Composite Rigid Packaging Box Assembly (Base Tray + Inner Core Wall + Telescoping Lid + Ribbon Trim)
    const trayGeo = createBeveledPlateGeometry(2.7, 2.1, 0.58, 0.05, 0.015);
    const cavityGeo = createBeveledPlateGeometry(2.44, 1.84, 0.52, 0.03, 0.008);
    const coreSleeveGeo = createBeveledPlateGeometry(2.58, 1.98, 0.46, 0.04, 0.01);
    const lidGeo = createBeveledPlateGeometry(2.82, 2.22, 0.26, 0.05, 0.016);
    const collarGeo = createBeveledPlateGeometry(2.74, 2.14, 0.04, 0.04, 0.005);
    disposables.push(trayGeo, cavityGeo, coreSleeveGeo, lidGeo, collarGeo);

    const interiorMat = new THREE.MeshStandardMaterial({
      color: 0x181b19,
      roughness: 0.85,
      metalness: 0.0,
    });
    const copperAccentMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.3,
      metalness: 0.78,
    });
    disposables.push(interiorMat, copperAccentMat);

    // 1. Base tray (bottom liner)
    const trayMesh = new THREE.Mesh(trayGeo, bottomMat);
    trayMesh.position.y = 0.31;
    trayMesh.castShadow = !isSoftwareGl;
    trayMesh.receiveShadow = true;
    group.add(trayMesh);
    plies.push({ object: trayMesh, baseY: 0.31, explodeOffset: -0.35, scaleWithThickness: false });

    // 2. Structural multilayer core neck sleeve
    const coreMesh = new THREE.Mesh(coreSleeveGeo, coreMat);
    coreMesh.position.y = 0.52;
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = true;
    group.add(coreMesh);
    plies.push({ object: coreMesh, baseY: 0.52, explodeOffset: 0.15, scaleWithThickness: false });

    // 3. Inner EVA/board tray insert
    const insertMesh = new THREE.Mesh(cavityGeo, interiorMat);
    insertMesh.position.y = 0.46;
    insertMesh.receiveShadow = true;
    group.add(insertMesh);
    plies.push({ object: insertMesh, baseY: 0.46, explodeOffset: 0.55, scaleWithThickness: false });

    // 4. Metallic foil band detail
    const collarMesh = new THREE.Mesh(collarGeo, copperAccentMat);
    collarMesh.position.y = 0.68;
    group.add(collarMesh);
    plies.push({ object: collarMesh, baseY: 0.68, explodeOffset: 0.92, scaleWithThickness: false });

    // 5. Rigid board top lid (showcases selected top face finish)
    const lidMesh = new THREE.Mesh(lidGeo, topMat);
    lidMesh.position.y = 0.78;
    lidMesh.castShadow = !isSoftwareGl;
    lidMesh.receiveShadow = true;
    group.add(lidMesh);
    plies.push({ object: lidMesh, baseY: 0.78, explodeOffset: 1.35, scaleWithThickness: false });
  } else {
    // Multilayer Rigid Board Sheet Stack (6 Distinct Physical Plies)
    const w = 3.2;
    const d = 2.3;

    const linerGeo = createBeveledPlateGeometry(w, d, 0.045, 0.04, 0.008);
    const coreGeo = createBeveledPlateGeometry(w * 0.996, d * 0.996, 0.085, 0.035, 0.008);
    const bondGeo = createBeveledPlateGeometry(w * 0.988, d * 0.988, 0.014, 0.03, 0.003);
    disposables.push(linerGeo, coreGeo, bondGeo);

    // Ply 1: Bottom Backing Liner
    const bottomPly = new THREE.Mesh(linerGeo, bottomMat);
    bottomPly.position.y = 0.06;
    bottomPly.castShadow = !isSoftwareGl;
    bottomPly.receiveShadow = true;
    group.add(bottomPly);
    plies.push({ object: bottomPly, baseY: 0.06, explodeOffset: -0.58, scaleWithThickness: true });

    // Ply 2: Lower Recycled Chip Core
    const corePly1 = new THREE.Mesh(coreGeo, coreMat);
    corePly1.position.y = 0.135;
    corePly1.castShadow = !isSoftwareGl;
    corePly1.receiveShadow = true;
    group.add(corePly1);
    plies.push({ object: corePly1, baseY: 0.135, explodeOffset: -0.24, scaleWithThickness: true });

    // Ply 3: Central Adhesive / Starch Bond Film
    const bondPly = new THREE.Mesh(bondGeo, adhesiveMat);
    bondPly.position.y = 0.195;
    group.add(bondPly);
    plies.push({ object: bondPly, baseY: 0.195, explodeOffset: 0.04, scaleWithThickness: false });

    // Ply 4: Upper Recycled Chip Core
    const corePly2 = new THREE.Mesh(coreGeo, coreMat);
    corePly2.position.y = 0.255;
    corePly2.castShadow = !isSoftwareGl;
    corePly2.receiveShadow = true;
    group.add(corePly2);
    plies.push({ object: corePly2, baseY: 0.255, explodeOffset: 0.34, scaleWithThickness: true });

    // Ply 5: Top Surface Liner (or White/Black/Kraft/PE-Lined)
    const topPly = new THREE.Mesh(linerGeo, topMat);
    topPly.position.y = 0.33;
    topPly.castShadow = !isSoftwareGl;
    topPly.receiveShadow = true;
    group.add(topPly);
    plies.push({ object: topPly, baseY: 0.33, explodeOffset: 0.68, scaleWithThickness: true });

    // Optional Ply 6: Food-Grade PE Barrier Film highlight
    if (grade.layers.hasPeBarrier) {
      const peFilmGeo = createBeveledPlateGeometry(w * 0.992, d * 0.992, 0.016, 0.035, 0.004);
      const peFilmMat = new THREE.MeshPhysicalMaterial({
        color: 0xe2f5ea,
        roughness: 0.12,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.78,
      });
      disposables.push(peFilmGeo, peFilmMat);

      const pePly = new THREE.Mesh(peFilmGeo, peFilmMat);
      pePly.position.y = 0.365;
      group.add(pePly);
      plies.push({ object: pePly, baseY: 0.365, explodeOffset: 1.05, scaleWithThickness: false });
    }
  }

  return {
    group,
    plies,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
