import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const DEFAULT_DRACO_DECODER_PATH =
  'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';

let dracoConfigured = false;

/**
 * Configures the Draco decoder path once before loading compressed GLTF/GLB models.
 */
export function configureDracoDecoder(
  decoderPath: string = DEFAULT_DRACO_DECODER_PATH,
): void {
  if (dracoConfigured) return;
  useGLTF.setDecoderPath(decoderPath);
  dracoConfigured = true;
}

/**
 * Preloads a Draco-compressed GLB/GLTF model into Drei's cache.
 */
export function preloadDracoModel(url: string): void {
  configureDracoDecoder();
  useGLTF.preload(url, true);
}

/**
 * Recursively disposes geometries, materials, and textures attached to a Three.js object.
 */
export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const materials = Array.isArray(obj.material)
        ? obj.material
        : [obj.material];

      for (let i = 0; i < materials.length; i += 1) {
        const mat = materials[i];
        if (!mat) continue;
        for (const value of Object.values(mat)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}
