"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

const buildings = [
  [-2.3, -0.2, 0.52, 1.15, 0.55],
  [-1.45, 0.15, 0.72, 1.8, 0.7],
  [-0.45, -0.38, 0.62, 1.25, 0.62],
  [0.45, 0.1, 0.82, 2.2, 0.78],
  [1.45, -0.12, 0.55, 1.42, 0.62],
  [2.25, 0.22, 0.74, 1.85, 0.56],
  [-0.95, 0.95, 0.42, 0.82, 0.45],
  [0.15, 0.82, 0.52, 1.2, 0.48],
];

export function HeroThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(25, 1, 0.1, 100);
    camera.position.set(0, 0.2, 11.6);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.45));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const city = new THREE.Group();
    city.rotation.x = -0.12;
    city.rotation.y = -0.24;
    city.position.x = 0.3;
    city.position.y = 0.38;
    city.scale.setScalar(0.92);
    scene.add(city);

    const geometries: Array<{ dispose: () => void }> = [];
    const materials: Array<{ dispose: () => void }> = [];

    buildings.forEach(([x, z, width, height, depth], index) => {
      const geometry = new THREE.BoxGeometry(width, height, depth);
      const material = new THREE.MeshBasicMaterial({
        color: index % 3 === 0 ? 0xf1a38b : 0x9cc9c6,
        transparent: true,
        opacity: index % 3 === 0 ? 0.42 : 0.26,
        wireframe: true,
      });
      const building = new THREE.Mesh(geometry, material);
      building.position.set(x, height / 2 - 1.35, z);
      city.add(building);
      geometries.push(geometry);
      materials.push(material);
    });

    const ringGeometry = new THREE.TorusGeometry(2.35, 0.018, 8, 96);
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xf1a38b, transparent: true, opacity: 0.64 });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.62;
    city.add(ring);
    geometries.push(ringGeometry);
    materials.push(ringMaterial);

    const groundGeometry = new THREE.CircleGeometry(2.28, 64);
    const groundMaterial = new THREE.MeshBasicMaterial({ color: 0x8db9b7, transparent: true, opacity: 0.08, side: THREE.DoubleSide });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.65;
    city.add(ground);
    geometries.push(groundGeometry);
    materials.push(groundMaterial);

    const connection = navigator as NavigatorWithConnection;
    const shouldReduce = reducedMotion === true || connection.connection?.saveData === true;
    let visible = true;
    let pageHidden = document.hidden;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const render = () => {
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!visible || pageHidden) return;
      currentX += (targetX - currentX) * 0.035;
      currentY += (targetY - currentY) * 0.035;
      city.rotation.y += 0.0016;
      city.rotation.x = -0.12 + currentY * 0.08;
      city.rotation.z = currentX * 0.04;
      ring.rotation.z += 0.0012;
      render();
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      if (shouldReduce) {
        render();
      } else {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -2;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const onVisibilityChange = () => {
      pageHidden = document.hidden;
      if (!pageHidden) start();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else window.cancelAnimationFrame(frame);
    }, { threshold: 0.05 });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    observer.observe(mount);
    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    start();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      observer.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return <div className="hero-three-scene" ref={mountRef} aria-hidden="true" />;
}
