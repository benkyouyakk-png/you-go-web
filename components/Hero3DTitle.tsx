"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three/webgpu";

export default function Hero3DTitle() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isMounted = true;
    let renderer: THREE.WebGPURenderer | null = null;

    const init = async () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      // 1. シーンとカメラ（左右が切れないギリギリまで近づける）
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
      camera.position.z = 5.8;

      // 2. WebGPUレンダラー（背景透明）
      const webgpuRenderer = new THREE.WebGPURenderer({
        antialias: true,
        alpha: true,
      });
      webgpuRenderer.setSize(width, height);
      webgpuRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      await webgpuRenderer.init();

      if (!isMounted) {
        webgpuRenderer.dispose();
        return;
      }

      renderer = webgpuRenderer;
      container.appendChild(renderer.domElement);

      // 3. 高精細キャンバスに日本語キャッチコピーを描画
      const canvas = document.createElement("canvas");
      const dpr = 2;
      canvas.width = 1800 * dpr;
      canvas.height = 460 * dpr;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, 1800, 460);

        // 立体的なドロップシャドウ
        ctx.shadowColor = "rgba(15, 23, 42, 0.85)";
        ctx.shadowBlur = 22;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 12;

        // フォントサイズを102pxに拡大
        ctx.font =
          'bold 102px "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // わずかな金の縁取り
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(253, 224, 71, 0.45)";
        ctx.strokeText("自らお店を経営する店主が作る、", 900, 145);
        ctx.strokeText("集客と予約につながるホームページ", 900, 305);

        // 白文字本体
        ctx.fillStyle = "#ffffff";
        ctx.fillText("自らお店を経営する店主が作る、", 900, 145);
        ctx.fillText("集客と予約につながるホームページ", 900, 305);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;

      // 4. 立体（厚みのある3Dプレート）として配置
      const group = new THREE.Group();
      scene.add(group);

      const frontGeo = new THREE.PlaneGeometry(10.0, 2.55);
      const frontMat = new THREE.MeshStandardNodeMaterial({
        map: texture,
        transparent: true,
        roughness: 0.25,
        metalness: 0.15,
      });
      const frontMesh = new THREE.Mesh(frontGeo, frontMat);
      frontMesh.position.z = 0.1;
      group.add(frontMesh);

      // 奥行き（立体的な影・厚み）を作る背面レイヤー
      const backMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        color: 0x1e293b,
        opacity: 0.6,
      });
      for (let i = 1; i <= 5; i++) {
        const layer = new THREE.Mesh(frontGeo, backMat);
        layer.position.z = 0.1 - i * 0.04;
        group.add(layer);
      }

      // 5. ライト（光の反射演出）
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
      scene.add(ambientLight);

      const pointLight = new THREE.PointLight(0xfffbeb, 18, 25);
      pointLight.position.set(0, 1.5, 4);
      scene.add(pointLight);

      // 6. マウス位置に連動して立体的に傾く操作
      let targetRotX = 0;
      let targetRotY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetRotY = x * 0.16;
        targetRotX = -y * 0.12;
        pointLight.position.x = x * 4.5;
        pointLight.position.y = -y * 2.5 + 1.5;
      };
      window.addEventListener("mousemove", handleMouseMove);

      // 7. アニメーションループ
      const clock = new THREE.Clock();
      renderer.setAnimationLoop(() => {
        const t = clock.getElapsedTime();
        group.position.y = Math.sin(t * 1.5) * 0.05;
        group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
        group.rotation.y += (targetRotY - group.rotation.y) * 0.08;

        renderer?.render(scene, camera);
      });

      // 8. リサイズ対応
      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("resize", handleResize);
        frontGeo.dispose();
        frontMat.dispose();
        backMat.dispose();
        texture.dispose();
      };
    };

    const cleanupPromise = init();

    return () => {
      isMounted = false;
      cleanupPromise.then((cleanup) => cleanup && cleanup());
      if (renderer) {
        renderer.setAnimationLoop(null);
        renderer.domElement.remove();
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="relative mx-auto mb-6 w-full">
      <h1 className="sr-only">
        自らお店を経営する店主が作る、集客と予約につながるホームページ
      </h1>

      <div
        ref={containerRef}
        className="h-48 w-full sm:h-64 md:h-72"
        aria-hidden="true"
      />
    </div>
  );
}
