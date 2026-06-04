declare module "three" {
  class Scene {
    add(object: Points): void;
    remove(object: Points): void;
  }

  class Vector3 {
    set(x: number, y: number, z: number): void;
  }

  class PerspectiveCamera {
    constructor(fov: number, aspect: number, near: number, far: number);
    aspect: number;
    position: Vector3;
    lookAt(x: number, y: number, z: number): void;
    updateProjectionMatrix(): void;
  }

  class WebGLRenderer {
    constructor(parameters?: { alpha?: boolean; antialias?: boolean });
    domElement: HTMLCanvasElement;
    setClearColor(color: number, alpha?: number): void;
    setPixelRatio(value: number): void;
    setSize(width: number, height: number, updateStyle?: boolean): void;
    render(scene: Scene, camera: PerspectiveCamera): void;
    dispose(): void;
  }

  class BufferAttribute {
    constructor(array: Float32Array, itemSize: number);
    needsUpdate: boolean;
  }

  class BufferGeometry {
    attributes: { position: BufferAttribute };
    setAttribute(name: string, attribute: BufferAttribute): void;
    dispose(): void;
  }

  class PointsMaterial {
    constructor(parameters?: {
      color?: number;
      opacity?: number;
      size?: number;
      sizeAttenuation?: boolean;
      transparent?: boolean;
      vertexColors?: boolean;
    });
    dispose(): void;
  }

  class Points {
    constructor(geometry: BufferGeometry, material: PointsMaterial);
  }
}
