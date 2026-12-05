"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

interface SignalSceneProps {
    sceneRoot: RefObject<HTMLElement | null>;
}

export default function SignalScene({ sceneRoot }: SignalSceneProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const root = sceneRoot.current;
        if (!canvas || !root) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let renderer: THREE.WebGLRenderer;

        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
                powerPreference: "low-power",
            });
        } catch (error) {
            console.error("The 3D signal field could not initialize WebGL.", error);
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
        camera.position.z = 15;

        const field = new THREE.Group();
        scene.add(field);

        const positions: THREE.Vector3[] = [];
        const particleCount = window.innerWidth < 720 ? 90 : 180;
        for (let index = 0; index < particleCount; index += 1) {
            const seed = index + 1;
            positions.push(new THREE.Vector3(
                (Math.sin(seed * 127.1) * 0.5 + 0.5) * 17 - 8.5,
                (Math.sin(seed * 311.7) * 0.5 + 0.5) * 9.5 - 4.75,
                (Math.sin(seed * 74.7) * 0.5 + 0.5) * 5 - 2.5,
            ));
        }

        const lineVertices: number[] = [];
        positions.forEach((point, index) => {
            const neighbours = positions
                .map((candidate, candidateIndex) => ({
                    candidate,
                    candidateIndex,
                    distance: point.distanceTo(candidate),
                }))
                .filter(({ candidateIndex, distance }) => candidateIndex > index && distance < 1.8)
                .sort((left, right) => left.distance - right.distance)
                .slice(0, 2);

            neighbours.forEach(({ candidate }) => {
                lineVertices.push(point.x, point.y, point.z, candidate.x, candidate.y, candidate.z);
            });
        });

        const lineGeometry = new THREE.BufferGeometry();
        lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(lineVertices, 3));
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xeee8f5,
            transparent: true,
            opacity: 0.14,
        });
        field.add(new THREE.LineSegments(lineGeometry, lineMaterial));

        const pointGeometry = new THREE.BufferGeometry();
        pointGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(
                positions.flatMap(({ x, y, z }) => [x, y, z]),
                3,
            ),
        );
        const pointMaterial = new THREE.PointsMaterial({
            color: 0xc92cff,
            size: 0.045,
            sizeAttenuation: true,
            transparent: true,
            opacity: 0.85,
        });
        field.add(new THREE.Points(pointGeometry, pointMaterial));

        const resize = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
            renderer.render(scene, camera);
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(root);
        resize();

        const pointer = { x: 0, y: 0 };
        const onPointerMove = (event: PointerEvent) => {
            const bounds = root.getBoundingClientRect();
            pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
            pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        };
        const onPointerLeave = () => {
            pointer.x = 0;
            pointer.y = 0;
        };

        if (!reducedMotion) {
            root.addEventListener("pointermove", onPointerMove, { passive: true });
            root.addEventListener("pointerleave", onPointerLeave);
            renderer.setAnimationLoop((time) => {
                const seconds = time * 0.001;
                field.rotation.y += (pointer.x * 0.08 - field.rotation.y) * 0.012;
                field.rotation.x += (pointer.y * 0.04 - field.rotation.x) * 0.012;
                field.rotation.z = Math.sin(seconds * 0.12) * 0.015;
                renderer.render(scene, camera);
            });
        }

        return () => {
            resizeObserver.disconnect();
            root.removeEventListener("pointermove", onPointerMove);
            root.removeEventListener("pointerleave", onPointerLeave);
            renderer.setAnimationLoop(null);
            lineGeometry.dispose();
            lineMaterial.dispose();
            pointGeometry.dispose();
            pointMaterial.dispose();
            renderer.dispose();
        };
    }, [sceneRoot]);

    return (
        <>
            <div className="signal-scene-fallback" aria-hidden="true" />
            <canvas
                ref={canvasRef}
                className="signal-scene-canvas"
                aria-hidden="true"
                data-testid="signal-scene"
            />
        </>
    );
}
