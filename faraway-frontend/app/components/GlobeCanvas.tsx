"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function GlobeCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const w = mountRef.current.clientWidth;
    const h = mountRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 2.8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Globe sphere
    const globeGeo = new THREE.SphereGeometry(1, 64, 64);
    const globeMat = new THREE.MeshPhongMaterial({
      color: 0x020812,
      emissive: 0x0a1628,
      transparent: true,
      opacity: 0.95,
      wireframe: false,
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globe);

    // Wireframe overlay
    const wireGeo = new THREE.SphereGeometry(1.001, 32, 32);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireMesh);

    // Atmosphere glow
    const atmGeo = new THREE.SphereGeometry(1.12, 64, 64);
    const atmMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmGeo, atmMat));

    // Outer glow ring
    const glowGeo = new THREE.SphereGeometry(1.25, 64, 64);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x0066ff,
      transparent: true,
      opacity: 0.02,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(glowGeo, glowMat));

    // Dots on globe surface (cities)
    const dotPositions: THREE.Vector3[] = [];
    const cities = [
      { lat: 40.7128, lon: -74.006 },   // New York
      { lat: 51.5074, lon: -0.1278 },   // London
      { lat: 35.6762, lon: 139.6503 },  // Tokyo
      { lat: 48.8566, lon: 2.3522 },    // Paris
      { lat: -33.8688, lon: 151.2093 }, // Sydney
      { lat: 55.7558, lon: 37.6173 },   // Moscow
      { lat: 28.6139, lon: 77.209 },    // Delhi
      { lat: 19.076, lon: 72.8777 },    // Mumbai
      { lat: 1.3521, lon: 103.8198 },   // Singapore
      { lat: 25.2048, lon: 55.2708 },   // Dubai
      { lat: -23.5505, lon: -46.6333 }, // São Paulo
      { lat: 37.7749, lon: -122.4194 }, // San Francisco
      { lat: 52.52, lon: 13.405 },      // Berlin
      { lat: 41.9028, lon: 12.4964 },   // Rome
      { lat: 22.3964, lon: 114.1095 },  // Hong Kong
    ];

    cities.forEach((city) => {
      const phi = (90 - city.lat) * (Math.PI / 180);
      const theta = (city.lon + 180) * (Math.PI / 180);
      const x = -(Math.sin(phi) * Math.cos(theta));
      const z = Math.sin(phi) * Math.sin(theta);
      const y = Math.cos(phi);
      dotPositions.push(new THREE.Vector3(x, y, z));
    });

    const dotGeo = new THREE.BufferGeometry();
    const dotVerts = new Float32Array(dotPositions.flatMap((p) => [p.x, p.y, p.z]));
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotVerts, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 0.035,
      transparent: true,
      opacity: 0.9,
    });
    scene.add(new THREE.Points(dotGeo, dotMat));

    // Flight arcs between cities
    const arcGroup = new THREE.Group();
    scene.add(arcGroup);

    const routePairs = [
      [0, 1], [1, 2], [2, 9], [0, 5], [3, 6], [6, 8], [8, 9],
      [4, 14], [7, 8], [10, 0], [11, 12], [13, 2], [1, 3],
    ];

    routePairs.forEach(([i, j], idx) => {
      const start = dotPositions[i];
      const end = dotPositions[j];
      const mid = new THREE.Vector3()
        .addVectors(start, end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(1.4);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(60);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      const hue = idx % 3 === 0 ? 0x00d4ff : idx % 3 === 1 ? 0x0066ff : 0x7c3aed;
      const arcMat = new THREE.LineBasicMaterial({
        color: hue,
        transparent: true,
        opacity: 0.35,
      });
      arcGroup.add(new THREE.Line(arcGeo, arcMat));
    });

    // Lights
    scene.add(new THREE.AmbientLight(0x1a2a4a, 1.5));
    const dirLight = new THREE.DirectionalLight(0x00d4ff, 0.8);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);
    const backLight = new THREE.DirectionalLight(0x0066ff, 0.4);
    backLight.position.set(-5, -3, -5);
    scene.add(backLight);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2000;
    const starVerts = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 15 + Math.random() * 30;
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      starVerts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starVerts[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starVerts[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starVerts, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Animate
    let frame: number;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      globe.rotation.y += 0.003;
      wireMesh.rotation.y += 0.003;
      arcGroup.rotation.y += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const onResize = () => {
      if (!mountRef.current) return;
      const w2 = mountRef.current.clientWidth;
      const h2 = mountRef.current.clientHeight;
      camera.aspect = w2 / h2;
      camera.updateProjectionMatrix();
      renderer.setSize(w2, h2);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
    />
  );
}
