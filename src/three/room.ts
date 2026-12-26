import * as THREE from "three";
import { createScreen } from "./screen";

export interface World {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (dt: number, elapsed: number) => void;
  setTheme: (dark: boolean) => void;
}

function canvasTex(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function windowTexture(dark: boolean): THREE.CanvasTexture {
  return canvasTex(1024, 640, (ctx) => {
    const w = 1024;
    const h = 640;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    if (dark) {
      g.addColorStop(0, "#0e0618");
      g.addColorStop(0.45, "#1a0e2e");
      g.addColorStop(1, "#2a1644");
    } else {
      g.addColorStop(0, "#f7d8e8");
      g.addColorStop(0.5, "#efc4dc");
      g.addColorStop(1, "#e0b0cc");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    if (dark) {
      for (let i = 0; i < 140; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h * 0.5;
        const r = Math.random() * 1.6 + 0.4;
        ctx.fillStyle = `rgba(255, 235, 250, ${0.35 + Math.random() * 0.65})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      const mx = w * 0.8;
      const my = h * 0.16;
      const mr = 46;
      ctx.fillStyle = "#c9a0dc";
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#b088c4";
      ctx.beginPath();
      ctx.arc(mx - 14, my - 6, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mx + 12, my + 14, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mx + 2, my - 18, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#fff0f6";
      ctx.beginPath();
      ctx.arc(w * 0.8, h * 0.16, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, 80 + Math.random() * 100, 20 + Math.random() * 30, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const mCol = dark ? "#241438" : "#d4a0bc";
    ctx.fillStyle = mCol;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    ctx.lineTo(w * 0.12, h * 0.4);
    ctx.lineTo(w * 0.28, h * 0.54);
    ctx.lineTo(w * 0.42, h * 0.36);
    ctx.lineTo(w * 0.58, h * 0.52);
    ctx.lineTo(w * 0.72, h * 0.4);
    ctx.lineTo(w * 0.88, h * 0.5);
    ctx.lineTo(w, h * 0.44);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const bCol = dark ? "#180c28" : "#c490b0";
    const winOn = dark;
    const buildings: [number, number, number, number][] = [
      [20, 0.55, 70, 0.45],
      [100, 0.48, 55, 0.52],
      [170, 0.58, 80, 0.42],
      [270, 0.45, 60, 0.55],
      [345, 0.52, 90, 0.48],
      [450, 0.42, 55, 0.58],
      [520, 0.55, 75, 0.45],
      [610, 0.48, 65, 0.52],
      [690, 0.4, 70, 0.6],
      [780, 0.52, 85, 0.48],
      [880, 0.46, 60, 0.54],
      [955, 0.55, 65, 0.45],
    ];
    buildings.forEach(([bx, by, bw, bh]) => {
      const y = h * by;
      const height = h * bh;
      ctx.fillStyle = bCol;
      ctx.fillRect(bx, y, bw, height);
      if (winOn) {
        const cols = Math.floor(bw / 14);
        const rows = Math.floor(height / 16);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (Math.random() > 0.45) continue;
            const wx = bx + 6 + c * 14;
            const wy = y + 8 + r * 16;
            if (wx + 6 > bx + bw || wy + 8 > y + height) continue;
            ctx.fillStyle = Math.random() > 0.3 ? "#ffd8a0" : "#ff9ec8";
            ctx.fillRect(wx, wy, 7, 9);
          }
        }
      }
    });

    ctx.fillStyle = dark ? "#3a1a30" : "#b07090";
    ctx.fillRect(w * 0.38, h * 0.28, 8, h * 0.32);
    ctx.fillRect(w * 0.36, h * 0.34, 48, 6);
    ctx.fillStyle = dark ? "#ff4d6a" : "#e04060";
    ctx.beginPath();
    ctx.arc(w * 0.38 + 4, h * 0.26, 5, 0, Math.PI * 2);
    ctx.fill();
  });
}

function posterTexture(): THREE.CanvasTexture {
  return canvasTex(256, 340, (ctx) => {
    ctx.fillStyle = "#5a3a70";
    ctx.fillRect(0, 0, 256, 340);
    ctx.strokeStyle = "#3d2850";
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, 244, 328);

    ctx.fillStyle = "#f0d070";
    ctx.beginPath();
    ctx.arc(128, 130, 58, 0.4, Math.PI * 1.7);
    ctx.fill();
    ctx.fillStyle = "#5a3a70";
    ctx.beginPath();
    ctx.arc(148, 118, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e8e0f0";
    ctx.beginPath();
    ctx.ellipse(118, 150, 28, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(98, 132, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(138, 132, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2a1a38";
    ctx.beginPath();
    ctx.arc(110, 148, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(126, 148, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2a1a38";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(118, 156, 6, 0.2, Math.PI - 0.2);
    ctx.stroke();

    ctx.fillStyle = "#f5e8ff";
    ctx.font = "bold 36px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText("HANG", 128, 250);
    ctx.fillText("IN THERE", 128, 292);
    ctx.textAlign = "left";
  });
}

function biologyTexture(): THREE.CanvasTexture {
  return canvasTex(256, 128, (ctx) => {
    ctx.fillStyle = "#f0a0b8";
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = "#c06088";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 112);

    ctx.strokeStyle = "#7040a0";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(55, 40);
    ctx.lineTo(35, 64);
    ctx.lineTo(55, 88);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(95, 40);
    ctx.lineTo(115, 64);
    ctx.lineTo(95, 88);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(70, 64);
    ctx.lineTo(80, 64);
    ctx.stroke();

    ctx.fillStyle = "#4a2040";
    ctx.font = "bold 28px ui-monospace, monospace";
    ctx.fillText("COMPUTER", 130, 56);
    ctx.fillText("SCIENCE", 130, 94);
  });
}

function photoTexture(): THREE.CanvasTexture {
  return canvasTex(128, 160, (ctx) => {
    ctx.fillStyle = "#f5d0e0";
    ctx.fillRect(0, 0, 128, 160);
    ctx.fillStyle = "#e8a8c8";
    ctx.beginPath();
    ctx.arc(64, 58, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3a2040";
    ctx.beginPath();
    ctx.arc(64, 48, 36, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#2a1530";
    ctx.beginPath();
    ctx.arc(52, 60, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(76, 60, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2a1530";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(64, 72, 8, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.fillStyle = "#ff8fb8";
    ctx.beginPath();
    ctx.moveTo(64, 92);
    ctx.lineTo(40, 140);
    ctx.lineTo(88, 140);
    ctx.closePath();
    ctx.fill();
  });
}

function deskMatTexture(): THREE.CanvasTexture {
  return canvasTex(512, 256, (ctx) => {
    ctx.fillStyle = "#f0b8d0";
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#e090b8";
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    const stars: [number, number, number][] = [
      [40, 40, 6],
      [90, 180, 5],
      [460, 50, 6],
      [440, 200, 5],
      [50, 210, 4],
      [470, 120, 4],
    ];
    stars.forEach(([x, y, r]) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    });

    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(480, 36, 14, 0.5, Math.PI * 1.6);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,140,180,0.5)";
    ctx.beginPath();
    ctx.moveTo(36, 120);
    ctx.bezierCurveTo(36, 110, 50, 110, 50, 120);
    ctx.bezierCurveTo(50, 132, 36, 140, 36, 150);
    ctx.bezierCurveTo(36, 140, 22, 132, 22, 120);
    ctx.bezierCurveTo(22, 110, 36, 110, 36, 120);
    ctx.fill();
  });
}

export function createWorld(): World {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#12081f");
  scene.fog = new THREE.Fog("#12081f", 7, 20);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 1.55, 3.4);

  const ambient = new THREE.AmbientLight("#6a4a88", 1.0);
  const hemi = new THREE.HemisphereLight("#8a6ab0", "#3a2048", 0.7);
  const key = new THREE.DirectionalLight("#e8c8f0", 1.4);
  key.position.set(2.8, 4.2, 2.8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;

  const screenLight = new THREE.PointLight("#ff9ec8", 6, 3.2, 2);
  screenLight.position.set(0, 1.4, 0.4);

  const lampLight = new THREE.PointLight("#ffb0d0", 9, 4.5, 2);
  lampLight.position.set(1.05, 1.3, -0.05);

  scene.add(ambient, hemi, key, screenLight, lampLight);

  const floorMat = new THREE.MeshStandardMaterial({ color: "#241430", roughness: 0.92, metalness: 0.04 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: "#2a1a3c", roughness: 0.95 });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), wallMat);
  wall.position.set(0, 7, -3.6);
  wall.receiveShadow = true;
  scene.add(wall);

  const wallL = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), wallMat);
  wallL.position.set(-8, 7, 0);
  wallL.rotation.y = Math.PI / 2;
  wallL.receiveShadow = true;
  scene.add(wallL);

  const trimMat = new THREE.MeshStandardMaterial({ color: "#3a2850", roughness: 0.6, metalness: 0.3 });

  const winTex = windowTexture(true);
  const winDayTex = windowTexture(false);
  const winMat = new THREE.MeshBasicMaterial({ map: winTex });
  const winPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.6), winMat);
  winPlane.position.set(0, 2.5, -3.55);
  scene.add(winPlane);

  const frameMatWin = new THREE.MeshStandardMaterial({ color: "#1e1230", roughness: 0.55, metalness: 0.35 });
  const winBarH = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.07, 0.05), frameMatWin);
  winBarH.position.set(0, 3.4, -3.5);
  scene.add(winBarH);
  const winBarH2 = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.06, 0.05), frameMatWin);
  winBarH2.position.set(0, 1.55, -3.5);
  scene.add(winBarH2);
  const winBarV = new THREE.Mesh(new THREE.BoxGeometry(0.07, 3.6, 0.05), frameMatWin);
  winBarV.position.set(0, 2.5, -3.5);
  scene.add(winBarV);
  const winEdgeL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.7, 0.06), frameMatWin);
  winEdgeL.position.set(-3.65, 2.5, -3.5);
  scene.add(winEdgeL);
  const winEdgeR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.7, 0.06), frameMatWin);
  winEdgeR.position.set(3.65, 2.5, -3.5);
  scene.add(winEdgeR);
  const winSill = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.1, 0.2), frameMatWin);
  winSill.position.set(0, 0.68, -3.45);
  scene.add(winSill);

  const stringLights: THREE.Mesh[] = [];
  const stringMat = new THREE.MeshStandardMaterial({
    color: "#ffd8a0",
    emissive: "#ffb060",
    emissiveIntensity: 2.2,
    roughness: 0.3,
  });
  const wireMat = new THREE.MeshBasicMaterial({ color: "#2a1a38" });
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const x = -3.4 + t * 6.8;
    const sag = Math.sin(t * Math.PI) * 0.18;
    const y = 3.28 - sag;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), stringMat);
    bulb.position.set(x, y - 0.04, -3.42);
    scene.add(bulb);
    stringLights.push(bulb);
    if (i < 22) {
      const t2 = (i + 1) / 22;
      const x2 = -3.4 + t2 * 6.8;
      const sag2 = Math.sin(t2 * Math.PI) * 0.18;
      const y2 = 3.28 - sag2;
      const mid = new THREE.Vector3((x + x2) / 2, (y + y2) / 2, -3.42);
      const len = Math.hypot(x2 - x, y2 - y);
      const wire = new THREE.Mesh(new THREE.BoxGeometry(len, 0.012, 0.012), wireMat);
      wire.position.copy(mid);
      wire.rotation.z = Math.atan2(y2 - y, x2 - x);
      scene.add(wire);
    }
  }

  const posterMat = new THREE.MeshStandardMaterial({ map: posterTexture(), roughness: 0.85 });
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.72), posterMat);
  poster.position.set(-3.2, 2.35, -3.48);
  scene.add(poster);

  const woodMat = new THREE.MeshStandardMaterial({ color: "#e8a0c0", roughness: 0.65, metalness: 0.05 });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.07, 1.1), woodMat);
  deskTop.position.set(0, 0.965, 0);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  scene.add(deskTop);

  const legMat = new THREE.MeshStandardMaterial({ color: "#c07098", roughness: 0.7, metalness: 0.1 });
  const legGeo = new THREE.BoxGeometry(0.08, 0.97, 0.08);
  const legPositions: [number, number, number][] = [
    [-1.15, 0.485, 0.44],
    [1.15, 0.485, 0.44],
    [-1.15, 0.485, -0.44],
    [1.15, 0.485, -0.44],
  ];
  legPositions.forEach((p) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(...p);
    leg.castShadow = true;
    leg.receiveShadow = true;
    scene.add(leg);
  });

  const matMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 0.7),
    new THREE.MeshStandardMaterial({ map: deskMatTexture(), roughness: 0.85 })
  );
  matMesh.rotation.x = -Math.PI / 2;
  matMesh.position.set(0.05, 1.003, 0.28);
  matMesh.receiveShadow = true;
  scene.add(matMesh);

  const frameMat = new THREE.MeshStandardMaterial({ color: "#e090b8", roughness: 0.4, metalness: 0.35 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.4, metalness: 0.3 });
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.78, 0.05), bezelMat);
  bezel.position.set(0, 1.42, -0.1);
  bezel.castShadow = true;
  bezel.receiveShadow = true;
  scene.add(bezel);

  const screen = createScreen();
  const screenTexture = new THREE.CanvasTexture(screen.canvas);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  screenTexture.minFilter = THREE.LinearFilter;
  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.7),
    new THREE.MeshBasicMaterial({ map: screenTexture })
  );
  screenPlane.position.set(0, 1.42, -0.07);
  scene.add(screenPlane);

  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.28, 0.07), frameMat);
  neck.position.set(0, 1.14, -0.28);
  neck.castShadow = true;
  scene.add(neck);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.04, 0.34), frameMat);
  base.position.set(0, 1.0, -0.28);
  base.castShadow = true;
  base.receiveShadow = true;
  scene.add(base);

  const kbMat = new THREE.MeshStandardMaterial({ color: "#f0a8c8", roughness: 0.55, metalness: 0.15 });
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.2), kbMat);
  keyboard.position.set(0, 1.02, 0.34);
  keyboard.rotation.x = -0.08;
  keyboard.castShadow = true;
  keyboard.receiveShadow = true;
  scene.add(keyboard);

  const keyPink = new THREE.MeshStandardMaterial({ color: "#ffd0e0", roughness: 0.5, metalness: 0.1 });
  const keyRose = new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.5, metalness: 0.1 });
  const keyGeo = new THREE.BoxGeometry(0.038, 0.012, 0.038);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 12; c++) {
      const k = new THREE.Mesh(keyGeo, (r + c) % 5 === 0 ? keyRose : keyPink);
      k.position.set(-0.26 + c * 0.047, 1.04, 0.27 + r * 0.045);
      k.castShadow = true;
      scene.add(k);
    }
  }

  const mouse = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 24, 18),
    new THREE.MeshStandardMaterial({ color: "#ffc0cb", roughness: 0.5, metalness: 0.1 })
  );
  mouse.position.set(0.55, 1.03, 0.3);
  mouse.scale.set(1, 0.55, 1.4);
  mouse.castShadow = true;
  scene.add(mouse);

  const bookColors = ["#f8b8c8", "#f0a0b8", "#e888a8", "#f0b0c0"];
  bookColors.forEach((col, i) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.045, 0.2),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.75 })
    );
    book.position.set(-0.95 + (i % 2) * 0.015, 1.025 + i * 0.047, 0.32 - (i % 2) * 0.01);
    book.rotation.y = (i % 2 === 0 ? -1 : 1) * 0.06;
    book.castShadow = true;
    book.receiveShadow = true;
    scene.add(book);
  });
  const bioLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.11),
    new THREE.MeshStandardMaterial({ map: biologyTexture(), roughness: 0.7 })
  );
  bioLabel.position.set(-0.95, 1.16, 0.43);
  bioLabel.rotation.x = -0.15;
  scene.add(bioLabel);

  const pen = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: "#d06088", roughness: 0.4, metalness: 0.3 })
  );
  pen.rotation.z = Math.PI / 2;
  pen.rotation.y = 0.4;
  pen.position.set(-0.55, 1.015, 0.42);
  pen.castShadow = true;
  scene.add(pen);

  const lampBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.12, 0.03, 32),
    new THREE.MeshStandardMaterial({ color: "#e090b8", roughness: 0.5, metalness: 0.35 })
  );
  lampBase.position.set(1.02, 1.015, -0.1);
  lampBase.castShadow = true;
  scene.add(lampBase);
  const lampArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.34, 16),
    new THREE.MeshStandardMaterial({ color: "#e090b8", roughness: 0.5, metalness: 0.35 })
  );
  lampArm.position.set(1.02, 1.19, -0.1);
  lampArm.castShadow = true;
  scene.add(lampArm);
  const lampArm2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.22, 16),
    new THREE.MeshStandardMaterial({ color: "#e090b8", roughness: 0.5, metalness: 0.35 })
  );
  lampArm2.position.set(0.92, 1.38, -0.05);
  lampArm2.rotation.z = 0.9;
  lampArm2.castShadow = true;
  scene.add(lampArm2);
  const lampHeadMat = new THREE.MeshStandardMaterial({
    color: "#f8c0dc",
    roughness: 0.4,
    metalness: 0.1,
    emissive: "#ff9ec8",
    emissiveIntensity: 1.2,
  });
  const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), lampHeadMat);
  lampHead.position.set(0.82, 1.48, 0);
  lampHead.rotation.z = 0.5;
  lampHead.castShadow = true;
  scene.add(lampHead);

  const potMat = new THREE.MeshStandardMaterial({ color: "#c888a8", roughness: 0.85 });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.058, 0.11, 32), potMat);
  pot.position.set(-0.78, 1.055, -0.15);
  pot.castShadow = true;
  pot.receiveShadow = true;
  scene.add(pot);
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.015, 24),
    new THREE.MeshStandardMaterial({ color: "#3a2838", roughness: 0.95 })
  );
  soil.position.set(-0.78, 1.11, -0.15);
  scene.add(soil);

  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.028, 0.05, 0.012, 0.13);
  leafShape.quadraticCurveTo(0, 0.155, -0.012, 0.13);
  leafShape.quadraticCurveTo(-0.028, 0.05, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 6);
  leafGeo.translate(0, 0, 0);

  const leafMat = new THREE.MeshStandardMaterial({
    color: "#4f9a5e",
    roughness: 0.6,
    side: THREE.DoubleSide,
  });
  const leafMat2 = new THREE.MeshStandardMaterial({
    color: "#6ab078",
    roughness: 0.6,
    side: THREE.DoubleSide,
  });
  const nodeMat = new THREE.MeshStandardMaterial({ color: "#3f7d4e", roughness: 0.65 });
  const stalkMat = new THREE.MeshStandardMaterial({ color: "#5aaa68", roughness: 0.55 });

  const plantParts: THREE.Object3D[] = [];

  function addLeaf(parent: THREE.Object3D, x: number, y: number, z: number, yaw: number, pitch: number, scale: number, alt: boolean) {
    const leaf = new THREE.Mesh(leafGeo, alt ? leafMat2 : leafMat);
    leaf.position.set(x, y, z);
    leaf.rotation.order = "YXZ";
    leaf.rotation.y = yaw;
    leaf.rotation.x = pitch;
    leaf.scale.setScalar(scale);
    leaf.castShadow = true;
    parent.add(leaf);
  }

  function addBamboo(baseX: number, baseZ: number, height: number, lean: number, leafScale: number) {
    const segH = 0.09;
    const segs = Math.round(height / segH);
    const r = 0.013;
    const group = new THREE.Group();
    group.position.set(baseX, 1.115, baseZ);
    group.rotation.z = lean;
    scene.add(group);
    plantParts.push(group);

    for (let i = 0; i < segs; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, segH * 0.92, 10), stalkMat);
      seg.position.y = segH * (i + 0.5);
      seg.castShadow = true;
      group.add(seg);
      const node = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.25, r * 1.25, 0.012, 10), nodeMat);
      node.position.y = segH * (i + 1);
      group.add(node);
    }

    const tipY = segH * segs;
    for (let i = 0; i < 7; i++) {
      const yaw = (i / 7) * Math.PI * 2 + 0.4;
      const pitch = 0.55 + (i % 3) * 0.2;
      addLeaf(group, 0, tipY - 0.01, 0, yaw, pitch, leafScale, i % 2 === 0);
    }
    for (let i = 0; i < 4; i++) {
      const yaw = (i / 4) * Math.PI * 2 + 1.1;
      const pitch = 0.9 + (i % 2) * 0.25;
      addLeaf(group, 0, tipY - 0.07, 0, yaw, pitch, leafScale * 0.85, i % 2 === 1);
    }
    for (let i = 0; i < 3; i++) {
      const yaw = (i / 3) * Math.PI * 2 + 0.9;
      addLeaf(group, 0, tipY * 0.55, 0, yaw, 0.85, leafScale * 0.75, i % 2 === 0);
    }
  }

  addBamboo(-0.78, -0.15, 0.42, 0.04, 1.05);
  addBamboo(-0.72, -0.11, 0.34, -0.1, 0.9);
  addBamboo(-0.85, -0.19, 0.38, 0.12, 0.95);
  addBamboo(-0.75, -0.2, 0.28, -0.05, 0.8);

  const photoFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.2, 0.02),
    new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.45, metalness: 0.25 })
  );
  photoFrame.position.set(1.0, 1.11, 0.28);
  photoFrame.rotation.y = -0.35;
  photoFrame.castShadow = true;
  scene.add(photoFrame);
  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(0.13, 0.17),
    new THREE.MeshStandardMaterial({ map: photoTexture(), roughness: 0.7 })
  );
  photo.position.set(1.0, 1.11, 0.29);
  photo.rotation.y = -0.35;
  photo.translateZ(0.012);
  scene.add(photo);

  // ---------- right wall + baseboards ----------
  const wallR = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), wallMat);
  wallR.position.set(8, 7, 0);
  wallR.rotation.y = -Math.PI / 2;
  wallR.receiveShadow = true;
  scene.add(wallR);

  const baseGeo = new THREE.BoxGeometry(30, 0.12, 0.04);
  const baseB = new THREE.Mesh(baseGeo, trimMat);
  baseB.position.set(0, 0.06, -3.57);
  scene.add(baseB);
  const baseL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 16), trimMat);
  baseL.position.set(-7.97, 0.06, 0);
  scene.add(baseL);
  const baseR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 16), trimMat);
  baseR.position.set(7.97, 0.06, 0);
  scene.add(baseR);

  // ---------- rug ----------
  const rugMat = new THREE.MeshStandardMaterial({ color: "#d890b8", roughness: 0.95 });
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.8), rugMat);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.008, 0.7);
  rug.receiveShadow = true;
  scene.add(rug);
  const rugInner = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 1.5),
    new THREE.MeshStandardMaterial({ color: "#e8a8c8", roughness: 0.95 })
  );
  rugInner.rotation.x = -Math.PI / 2;
  rugInner.position.set(0, 0.012, 0.7);
  scene.add(rugInner);

  // ---------- pink gaming chair ----------
  const chairPink = new THREE.MeshStandardMaterial({ color: "#ff9ec4", roughness: 0.55, metalness: 0.05 });
  const chairPinkDark = new THREE.MeshStandardMaterial({ color: "#f080a8", roughness: 0.55, metalness: 0.05 });
  const chairWhite = new THREE.MeshStandardMaterial({ color: "#fff2f7", roughness: 0.5, metalness: 0.08 });
  const chairChrome = new THREE.MeshStandardMaterial({ color: "#e8e8f0", roughness: 0.3, metalness: 0.55 });

  const quiltTex = canvasTex(128, 256, (ctx) => {
    ctx.fillStyle = "#ff9ec4";
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 2;
    const s = 22;
    for (let y = -s; y < 256 + s; y += s) {
      for (let x = -s; x < 128 + s; x += s) {
        ctx.beginPath();
        ctx.moveTo(x, y + s / 2);
        ctx.lineTo(x + s / 2, y);
        ctx.lineTo(x + s, y + s / 2);
        ctx.lineTo(x + s / 2, y + s);
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.strokeStyle = "rgba(200,80,130,0.35)";
    ctx.lineWidth = 1;
    for (let y = -s; y < 256 + s; y += s) {
      for (let x = -s; x < 128 + s; x += s) {
        ctx.beginPath();
        ctx.moveTo(x + 1, y + s / 2);
        ctx.lineTo(x + s / 2, y + 1);
        ctx.lineTo(x + s - 1, y + s / 2);
        ctx.lineTo(x + s / 2, y + s - 1);
        ctx.closePath();
        ctx.stroke();
      }
    }
  });
  const quiltMat = new THREE.MeshStandardMaterial({ map: quiltTex, roughness: 0.6 });

  const chair = new THREE.Group();
  chair.position.set(0.1, 0, 1.05);
  chair.rotation.y = Math.PI;
  scene.add(chair);

  // 5-star base + casters
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 16), chairWhite);
  hub.position.y = 0.06;
  hub.castShadow = true;
  chair.add(hub);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI / 2;
    const legLen = 0.32;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(legLen, 0.035, 0.055), chairWhite);
    leg.position.set(Math.cos(a) * legLen * 0.45, 0.055, Math.sin(a) * legLen * 0.45);
    leg.rotation.y = -a;
    leg.castShadow = true;
    chair.add(leg);

    const casterY = 0.03;
    const wheel = new THREE.Mesh(
      new THREE.TorusGeometry(0.03, 0.014, 8, 16),
      chairPink
    );
    wheel.position.set(Math.cos(a) * legLen, casterY, Math.sin(a) * legLen);
    wheel.rotation.y = -a + Math.PI / 2;
    wheel.rotation.x = Math.PI / 2;
    wheel.castShadow = true;
    chair.add(wheel);
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 8), chairWhite);
    wheelHub.position.set(Math.cos(a) * legLen, casterY, Math.sin(a) * legLen);
    wheelHub.rotation.z = Math.PI / 2;
    wheelHub.rotation.y = -a;
    chair.add(wheelHub);
    const casterStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 8), chairChrome);
    casterStem.position.set(Math.cos(a) * legLen, 0.07, Math.sin(a) * legLen);
    chair.add(casterStem);
  }

  // gas cylinder
  const gasOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.28, 16), chairChrome);
  gasOuter.position.y = 0.22;
  gasOuter.castShadow = true;
  chair.add(gasOuter);
  const gasInner = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 12), chairWhite);
  gasInner.position.y = 0.38;
  chair.add(gasInner);
  const tiltPlate = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.28), chairPinkDark);
  tiltPlate.position.y = 0.44;
  tiltPlate.castShadow = true;
  chair.add(tiltPlate);

  // seat: main + bolsters + white stripe
  const seatMain = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.48), chairPink);
  seatMain.position.y = 0.5;
  seatMain.castShadow = true;
  seatMain.receiveShadow = true;
  chair.add(seatMain);
  const seatStripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.46), chairWhite);
  seatStripe.position.y = 0.55;
  chair.add(seatStripe);
  const bolsterL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.46), chairPinkDark);
  bolsterL.position.set(-0.26, 0.53, 0);
  bolsterL.rotation.z = 0.2;
  bolsterL.castShadow = true;
  chair.add(bolsterL);
  const bolsterR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.46), chairPinkDark);
  bolsterR.position.set(0.26, 0.53, 0);
  bolsterR.rotation.z = -0.2;
  bolsterR.castShadow = true;
  chair.add(bolsterR);
  const seatFront = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.08), chairPink);
  seatFront.position.set(0, 0.48, 0.26);
  seatFront.castShadow = true;
  chair.add(seatFront);

  // tall racing backrest with wings
  const backCore = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.07), chairPink);
  backCore.position.set(0, 0.9, -0.22);
  backCore.castShadow = true;
  backCore.receiveShadow = true;
  chair.add(backCore);

  const backQuilt = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.42), quiltMat);
  backQuilt.position.set(0, 0.88, -0.18);
  chair.add(backQuilt);

  const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.64, 0.14), chairPinkDark);
  wingL.position.set(-0.26, 0.9, -0.2);
  wingL.rotation.z = 0.1;
  wingL.castShadow = true;
  chair.add(wingL);
  const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.64, 0.14), chairPinkDark);
  wingR.position.set(0.26, 0.9, -0.2);
  wingR.rotation.z = -0.1;
  wingR.castShadow = true;
  chair.add(wingR);

  // shoulder wings (wider at top)
  const shoulderL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.12), chairPink);
  shoulderL.position.set(-0.24, 1.18, -0.2);
  shoulderL.rotation.z = 0.35;
  shoulderL.castShadow = true;
  chair.add(shoulderL);
  const shoulderR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.12), chairPink);
  shoulderR.position.set(0.24, 1.18, -0.2);
  shoulderR.rotation.z = -0.35;
  shoulderR.castShadow = true;
  chair.add(shoulderR);

  // headrest top + pillow
  const headTop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.08), chairPink);
  headTop.position.set(0, 1.3, -0.22);
  headTop.castShadow = true;
  chair.add(headTop);
  const headPillow = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.1), chairWhite);
  headPillow.position.set(0, 1.28, -0.15);
  headPillow.castShadow = true;
  chair.add(headPillow);
  const headPillowBandL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.105), chairPink);
  headPillowBandL.position.set(-0.1, 1.28, -0.15);
  chair.add(headPillowBandL);
  const headPillowBandR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.105), chairPink);
  headPillowBandR.position.set(0.1, 1.28, -0.15);
  chair.add(headPillowBandR);

  // lumbar cushion
  const lumbar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.08), chairWhite);
  lumbar.position.set(0, 0.68, -0.15);
  lumbar.castShadow = true;
  chair.add(lumbar);
  const lumbarBandL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.085), chairPink);
  lumbarBandL.position.set(-0.12, 0.68, -0.15);
  chair.add(lumbarBandL);
  const lumbarBandR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.085), chairPink);
  lumbarBandR.position.set(0.12, 0.68, -0.15);
  chair.add(lumbarBandR);

  // armrests: post + pink pad
  [-1, 1].forEach((side) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.22, 10), chairWhite);
    post.position.set(side * 0.34, 0.6, 0.02);
    post.castShadow = true;
    chair.add(post);
    const armBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.04), chairChrome);
    armBracket.position.set(side * 0.3, 0.7, 0.02);
    chair.add(armBracket);
    const armPad = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.28), chairPink);
    armPad.position.set(side * 0.34, 0.73, 0.04);
    armPad.castShadow = true;
    chair.add(armPad);
    const armPadTop = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.24), chairWhite);
    armPadTop.position.set(side * 0.34, 0.755, 0.04);
    chair.add(armPadTop);
  });

  // ---------- bed (right side) ----------
  const bedFrameMat = new THREE.MeshStandardMaterial({ color: "#b86890", roughness: 0.65, metalness: 0.05 });
  const mattressMat = new THREE.MeshStandardMaterial({ color: "#f5e0ea", roughness: 0.9 });
  const blanketMat = new THREE.MeshStandardMaterial({ color: "#e890b8", roughness: 0.92 });
  const pillowMat = new THREE.MeshStandardMaterial({ color: "#ffe0ee", roughness: 0.9 });
  const sheetMat = new THREE.MeshStandardMaterial({ color: "#f8c8dc", roughness: 0.92 });

  const bed = new THREE.Group();
  bed.position.set(3.1, 0, -0.6);
  bed.rotation.y = -Math.PI / 2;
  scene.add(bed);

  const bedBase = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 2.15), bedFrameMat);
  bedBase.position.y = 0.2;
  bedBase.castShadow = true;
  bedBase.receiveShadow = true;
  bed.add(bedBase);

  const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.18, 2.05), mattressMat);
  mattress.position.y = 0.4;
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  bed.add(mattress);

  const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.04, 2.06), sheetMat);
  sheet.position.y = 0.5;
  bed.add(sheet);

  const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 1.25), blanketMat);
  blanket.position.set(0, 0.53, 0.38);
  blanket.castShadow = true;
  bed.add(blanket);
  const blanketFold = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.05, 0.2), pillowMat);
  blanketFold.position.set(0, 0.56, -0.2);
  bed.add(blanketFold);

  const pillow1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.34), pillowMat);
  pillow1.position.set(-0.35, 0.56, -0.78);
  pillow1.rotation.y = 0.08;
  pillow1.castShadow = true;
  bed.add(pillow1);
  const pillow2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.34), pillowMat);
  pillow2.position.set(0.35, 0.56, -0.78);
  pillow2.rotation.y = -0.06;
  pillow2.castShadow = true;
  bed.add(pillow2);

  const headboard = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.55, 0.08), bedFrameMat);
  headboard.position.set(0, 0.55, -1.1);
  headboard.castShadow = true;
  bed.add(headboard);

  // folded clothes on bed
  const fold1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.06, 0.3),
    new THREE.MeshStandardMaterial({ color: "#ffd0e0", roughness: 0.9 })
  );
  fold1.position.set(0.4, 0.58, 0.15);
  fold1.rotation.y = 0.15;
  fold1.castShadow = true;
  bed.add(fold1);
  const fold2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.05, 0.28),
    new THREE.MeshStandardMaterial({ color: "#c8a0e0", roughness: 0.9 })
  );
  fold2.position.set(0.4, 0.64, 0.15);
  fold2.rotation.y = -0.1;
  fold2.castShadow = true;
  bed.add(fold2);
  const fold3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.05, 0.26),
    new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.9 })
  );
  fold3.position.set(0.4, 0.69, 0.16);
  fold3.rotation.y = 0.05;
  bed.add(fold3);

  // plush cat on bed
  const plushMat = new THREE.MeshStandardMaterial({ color: "#f0e0f8", roughness: 0.95 });
  const plush = new THREE.Group();
  plush.position.set(-0.35, 0.58, 0.35);
  plush.rotation.y = 0.5;
  bed.add(plush);
  const plushBody = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), plushMat);
  plushBody.scale.set(1.2, 0.9, 1.3);
  plushBody.castShadow = true;
  plush.add(plushBody);
  const plushHead = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), plushMat);
  plushHead.position.set(0, 0.1, 0.1);
  plush.add(plushHead);
  const earGeo = new THREE.ConeGeometry(0.03, 0.05, 6);
  const earL = new THREE.Mesh(earGeo, plushMat);
  earL.position.set(-0.05, 0.18, 0.08);
  plush.add(earL);
  const earR = new THREE.Mesh(earGeo, plushMat);
  earR.position.set(0.05, 0.18, 0.08);
  plush.add(earR);

  // ---------- nightstand ----------
  const nightMat = new THREE.MeshStandardMaterial({ color: "#d088a8", roughness: 0.7 });
  const nightstand = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 0.4), nightMat);
  nightstand.position.set(3.1, 0.25, -2.0);
  nightstand.castShadow = true;
  nightstand.receiveShadow = true;
  scene.add(nightstand);
  const drawer = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.16, 0.03),
    new THREE.MeshStandardMaterial({ color: "#e8a8c4", roughness: 0.65 })
  );
  drawer.position.set(3.1, 0.35, -1.79);
  scene.add(drawer);
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.02, 12, 8),
    new THREE.MeshStandardMaterial({ color: "#ffb0d0", roughness: 0.3, metalness: 0.4 })
  );
  knob.position.set(3.1, 0.35, -1.77);
  scene.add(knob);
  const bookNS = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.04, 0.16),
    new THREE.MeshStandardMaterial({ color: "#a070c8", roughness: 0.8 })
  );
  bookNS.position.set(3.05, 0.52, -2.0);
  bookNS.rotation.y = 0.3;
  bookNS.castShadow = true;
  scene.add(bookNS);
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.035, 0.09, 16),
    new THREE.MeshStandardMaterial({ color: "#f0b8d0", roughness: 0.45 })
  );
  cup.position.set(3.25, 0.545, -1.9);
  cup.castShadow = true;
  scene.add(cup);

  // ---------- wardrobe (left, against back wall) ----------
  const wardMat = new THREE.MeshStandardMaterial({ color: "#c87898", roughness: 0.6, metalness: 0.05 });
  const wardDoorMat = new THREE.MeshStandardMaterial({ color: "#e090b0", roughness: 0.55, metalness: 0.08 });
  const wardrobe = new THREE.Group();
  wardrobe.position.set(-3.0, 0, -2.7);
  scene.add(wardrobe);

  const wardBody = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.1, 0.55), wardMat);
  wardBody.position.y = 1.05;
  wardBody.castShadow = true;
  wardBody.receiveShadow = true;
  wardrobe.add(wardBody);

  const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.0, 0.04), wardDoorMat);
  doorL.position.set(-0.33, 1.05, 0.29);
  doorL.castShadow = true;
  wardrobe.add(doorL);
  const doorR = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.0, 0.04), wardDoorMat);
  doorR.position.set(0.48, 1.05, 0.12);
  doorR.rotation.y = -0.9;
  doorR.castShadow = true;
  wardrobe.add(doorR);

  const handleMat = new THREE.MeshStandardMaterial({ color: "#ffd0e0", roughness: 0.3, metalness: 0.5 });
  const h1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), handleMat);
  h1.position.set(-0.08, 1.05, 0.32);
  wardrobe.add(h1);
  const h2 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), handleMat);
  h2.position.set(0.28, 1.05, 0.28);
  h2.rotation.y = -0.9;
  wardrobe.add(h2);

  // hanging clothes inside open side
  const hangBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 1.1, 8),
    new THREE.MeshStandardMaterial({ color: "#8a6078", roughness: 0.4, metalness: 0.4 })
  );
  hangBar.rotation.z = Math.PI / 2;
  hangBar.position.set(0.15, 1.85, 0.15);
  wardrobe.add(hangBar);

  const hangColors = ["#ff8fb8", "#c8a0e0", "#ffd0e0", "#7ddea8", "#ffb060"];
  hangColors.forEach((col, i) => {
    const garment = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.55, 0.04),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 })
    );
    garment.position.set(-0.05 + i * 0.12, 1.52, 0.15);
    garment.rotation.z = (i - 2) * 0.03;
    garment.castShadow = true;
    wardrobe.add(garment);
    const hook = new THREE.Mesh(
      new THREE.TorusGeometry(0.02, 0.005, 6, 12),
      new THREE.MeshStandardMaterial({ color: "#d0a0b8", roughness: 0.4, metalness: 0.4 })
    );
    hook.position.set(-0.05 + i * 0.12, 1.84, 0.15);
    wardrobe.add(hook);
  });

  // shelf inside with folded clothes
  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.03, 0.45),
    new THREE.MeshStandardMaterial({ color: "#b06888", roughness: 0.7 })
  );
  shelf.position.set(-0.3, 1.35, 0.05);
  wardrobe.add(shelf);
  ["#ffd0e0", "#e890b8", "#c8a0e0"].forEach((col, i) => {
    const fold = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.06, 0.28),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 })
    );
    fold.position.set(-0.3, 1.4 + i * 0.065, 0.05);
    fold.rotation.y = (i - 1) * 0.08;
    fold.castShadow = true;
    wardrobe.add(fold);
  });

  // ---------- laundry basket + clothes on floor ----------
  const basket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.16, 0.36, 16),
    new THREE.MeshStandardMaterial({ color: "#e8a8c4", roughness: 0.85 })
  );
  basket.position.set(-2.2, 0.18, -1.6);
  basket.castShadow = true;
  basket.receiveShadow = true;
  scene.add(basket);
  const basketRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.2, 0.015, 8, 24),
    new THREE.MeshStandardMaterial({ color: "#d088a8", roughness: 0.7 })
  );
  basketRim.rotation.x = Math.PI / 2;
  basketRim.position.set(-2.2, 0.36, -1.6);
  scene.add(basketRim);
  const spill1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.05, 0.16),
    new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.9 })
  );
  spill1.position.set(-2.15, 0.38, -1.55);
  spill1.rotation.y = 0.4;
  spill1.castShadow = true;
  scene.add(spill1);
  const spill2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.05, 0.15),
    new THREE.MeshStandardMaterial({ color: "#c8a0e0", roughness: 0.9 })
  );
  spill2.position.set(-2.28, 0.39, -1.68);
  spill2.rotation.y = -0.3;
  scene.add(spill2);
  const spill3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.04, 0.14),
    new THREE.MeshStandardMaterial({ color: "#ffd0e0", roughness: 0.9 })
  );
  spill3.position.set(-1.95, 0.03, -1.4);
  spill3.rotation.y = 0.9;
  spill3.castShadow = true;
  scene.add(spill3);

  // ---------- trash bin under desk ----------
  const bin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.08, 0.24, 16),
    new THREE.MeshStandardMaterial({ color: "#6a4a78", roughness: 0.7, metalness: 0.15 })
  );
  bin.position.set(-0.7, 0.12, 0.15);
  bin.castShadow = true;
  bin.receiveShadow = true;
  scene.add(bin);
  const crumpled = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.04, 0),
    new THREE.MeshStandardMaterial({ color: "#f5e0ec", roughness: 0.95 })
  );
  crumpled.position.set(-0.68, 0.26, 0.14);
  crumpled.rotation.set(0.4, 0.7, 0.2);
  scene.add(crumpled);

  // ---------- slippers by bed ----------
  const slipMat = new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.9 });
  const slip1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 0.24), slipMat);
  slip1.position.set(2.35, 0.02, 0.45);
  slip1.rotation.y = 0.15;
  slip1.castShadow = true;
  scene.add(slip1);
  const slip2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 0.24), slipMat);
  slip2.position.set(2.5, 0.02, 0.5);
  slip2.rotation.y = -0.1;
  slip2.castShadow = true;
  scene.add(slip2);

  // ---------- backpack on floor ----------
  const packMat = new THREE.MeshStandardMaterial({ color: "#a070c8", roughness: 0.85 });
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.4, 0.18), packMat);
  pack.position.set(-2.0, 0.2, 0.3);
  pack.rotation.y = 0.35;
  pack.rotation.z = 0.08;
  pack.castShadow = true;
  pack.receiveShadow = true;
  scene.add(pack);
  const packPocket = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.06),
    new THREE.MeshStandardMaterial({ color: "#b888d8", roughness: 0.85 })
  );
  packPocket.position.set(-1.95, 0.14, 0.4);
  packPocket.rotation.y = 0.35;
  scene.add(packPocket);
  const strapGeo = new THREE.BoxGeometry(0.04, 0.28, 0.03);
  const strap1 = new THREE.Mesh(strapGeo, packMat);
  strap1.position.set(-2.1, 0.28, 0.2);
  strap1.rotation.y = 0.35;
  scene.add(strap1);
  const strap2 = new THREE.Mesh(strapGeo, packMat);
  strap2.position.set(-1.92, 0.28, 0.38);
  strap2.rotation.y = 0.35;
  scene.add(strap2);

  // ---------- wall shelf (left of window) + trinkets ----------
  const shelfMat = new THREE.MeshStandardMaterial({ color: "#d088a8", roughness: 0.65 });
  const wallShelf = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.22), shelfMat);
  wallShelf.position.set(-2.2, 2.0, -3.35);
  wallShelf.castShadow = true;
  scene.add(wallShelf);
  const bracketL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.18), shelfMat);
  bracketL.position.set(-2.55, 1.92, -3.38);
  scene.add(bracketL);
  const bracketR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.18), shelfMat);
  bracketR.position.set(-1.85, 1.92, -3.38);
  scene.add(bracketR);

  const shelfBook1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.24, 0.16),
    new THREE.MeshStandardMaterial({ color: "#ff8fb8", roughness: 0.8 })
  );
  shelfBook1.position.set(-2.45, 2.14, -3.35);
  shelfBook1.rotation.z = 0.05;
  shelfBook1.castShadow = true;
  scene.add(shelfBook1);
  const shelfBook2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.22, 0.15),
    new THREE.MeshStandardMaterial({ color: "#c8a0e0", roughness: 0.8 })
  );
  shelfBook2.position.set(-2.36, 2.13, -3.35);
  shelfBook2.castShadow = true;
  scene.add(shelfBook2);
  const shelfBook3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.2, 0.15),
    new THREE.MeshStandardMaterial({ color: "#ffd0e0", roughness: 0.8 })
  );
  shelfBook3.position.set(-2.27, 2.12, -3.35);
  shelfBook3.rotation.z = -0.08;
  scene.add(shelfBook3);

  const candle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.1, 16),
    new THREE.MeshStandardMaterial({ color: "#ffe0ee", roughness: 0.7 })
  );
  candle.position.set(-1.95, 2.07, -3.35);
  candle.castShadow = true;
  scene.add(candle);
  const flameMat = new THREE.MeshStandardMaterial({
    color: "#ffd8a0",
    emissive: "#ffb060",
    emissiveIntensity: 2.5,
    roughness: 0.3,
  });
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), flameMat);
  flame.scale.y = 1.6;
  flame.position.set(-1.95, 2.14, -3.35);
  scene.add(flame);

  const tinyPlantPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.04, 0.07, 12),
    new THREE.MeshStandardMaterial({ color: "#f0b8d0", roughness: 0.8 })
  );
  tinyPlantPot.position.set(-2.1, 2.055, -3.35);
  scene.add(tinyPlantPot);
  const tinyLeaf = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 10, 8),
    new THREE.MeshStandardMaterial({ color: "#5aaa68", roughness: 0.65 })
  );
  tinyLeaf.scale.set(1, 0.8, 1);
  tinyLeaf.position.set(-2.1, 2.13, -3.35);
  tinyLeaf.castShadow = true;
  scene.add(tinyLeaf);

  // ---------- door on right wall ----------
  const doorMat = new THREE.MeshStandardMaterial({ color: "#a06888", roughness: 0.6, metalness: 0.05 });
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 0.95), doorMat);
  door.position.set(7.9, 1.05, 1.4);
  door.castShadow = true;
  door.receiveShadow = true;
  scene.add(door);
  const doorPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.7, 0.35),
    new THREE.MeshStandardMaterial({ color: "#c888a8", roughness: 0.55 })
  );
  doorPanel.position.set(7.84, 1.45, 1.4);
  scene.add(doorPanel);
  const doorKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 12, 8),
    new THREE.MeshStandardMaterial({ color: "#ffd0e0", roughness: 0.3, metalness: 0.5 })
  );
  doorKnob.position.set(7.82, 1.05, 1.05);
  scene.add(doorKnob);

  // ---------- poster + fairy lights on side wall ----------
  const poster2 = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.65),
    new THREE.MeshStandardMaterial({ map: posterTexture(), roughness: 0.85 })
  );
  poster2.position.set(7.92, 2.2, -0.4);
  poster2.rotation.y = -Math.PI / 2;
  scene.add(poster2);

  // ---------- floor lamp corner ----------
  const flBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.14, 0.03, 20),
    new THREE.MeshStandardMaterial({ color: "#e090b8", roughness: 0.5, metalness: 0.3 })
  );
  flBase.position.set(2.2, 0.015, -2.6);
  flBase.castShadow = true;
  scene.add(flBase);
  const flPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 1.5, 12),
    new THREE.MeshStandardMaterial({ color: "#e090b8", roughness: 0.5, metalness: 0.3 })
  );
  flPole.position.set(2.2, 0.77, -2.6);
  flPole.castShadow = true;
  scene.add(flPole);
  const flShadeMat = new THREE.MeshStandardMaterial({
    color: "#f8c0dc",
    roughness: 0.45,
    emissive: "#ff9ec8",
    emissiveIntensity: 0.9,
    side: THREE.DoubleSide,
  });
  const flShade = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.22, 20, 1, true), flShadeMat);
  flShade.position.set(2.2, 1.58, -2.6);
  flShade.castShadow = true;
  scene.add(flShade);
  const flBulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), flameMat.clone());
  flBulb.position.set(2.2, 1.55, -2.6);
  scene.add(flBulb);
  const flLight = new THREE.PointLight("#ffb0d0", 4, 5, 2);
  flLight.position.set(2.2, 1.5, -2.6);
  scene.add(flLight);

  // ---------- yoga mat / floor cushion ----------
  const cushion = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.1, 24),
    new THREE.MeshStandardMaterial({ color: "#c8a0e0", roughness: 0.92 })
  );
  cushion.position.set(-1.6, 0.05, 1.3);
  cushion.castShadow = true;
  cushion.receiveShadow = true;
  scene.add(cushion);
  const cushionTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.26, 0.03, 24),
    new THREE.MeshStandardMaterial({ color: "#d8b8f0", roughness: 0.92 })
  );
  cushionTop.position.set(-1.6, 0.11, 1.3);
  scene.add(cushionTop);

  // ---------- small rug by bed ----------
  const bedsideRug = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.7),
    new THREE.MeshStandardMaterial({ color: "#e8a8c8", roughness: 0.95 })
  );
  bedsideRug.rotation.x = -Math.PI / 2;
  bedsideRug.position.set(2.4, 0.01, 0.15);
  scene.add(bedsideRug);

  let lampIntensity = 9;
  let isDark = true;

  const update = (dt: number, elapsed: number) => {
    screen.update(dt, elapsed);
    screenTexture.needsUpdate = true;

    lampLight.intensity = lampIntensity + Math.sin(elapsed * 9) * 0.4 + Math.sin(elapsed * 23) * 0.25;
    stringMat.emissiveIntensity = isDark
      ? 2.0 + Math.sin(elapsed * 3.5) * 0.5 + Math.sin(elapsed * 11) * 0.2
      : 0.4;
    if (isDark) {
      flameMat.emissiveIntensity = 2.2 + Math.sin(elapsed * 12) * 0.5 + Math.sin(elapsed * 31) * 0.3;
      flame.scale.y = 1.5 + Math.sin(elapsed * 14) * 0.2;
      flShadeMat.emissiveIntensity = 0.9 + Math.sin(elapsed * 7) * 0.08;
      flLight.intensity = 4 + Math.sin(elapsed * 8) * 0.3;
    } else {
      flameMat.emissiveIntensity = 0.3;
      flame.scale.y = 1.5;
      flShadeMat.emissiveIntensity = 0;
      flLight.intensity = 0.8;
    }

    plantParts.forEach((p, i) => {
      p.rotation.z += Math.sin(elapsed * 1.3 + i) * 0.0005;
    });
  };

  const setTheme = (dark: boolean) => {
    isDark = dark;
    const fog = scene.fog as THREE.Fog;
    if (dark) {
      scene.background = new THREE.Color("#12081f");
      fog.color.set("#12081f");
      ambient.color.set("#6a4a88");
      ambient.intensity = 1.0;
      hemi.color.set("#8a6ab0");
      hemi.groundColor.set("#3a2048");
      hemi.intensity = 0.7;
      key.color.set("#e8c8f0");
      key.intensity = 1.4;
      lampIntensity = 9;
      wallMat.color.set("#2a1a3c");
      floorMat.color.set("#241430");
      woodMat.color.set("#e8a0c0");
      legMat.color.set("#c07098");
      trimMat.color.set("#3a2850");
      frameMatWin.color.set("#1e1230");
      frameMat.color.set("#e090b8");
      lampHeadMat.emissiveIntensity = 1.2;
      lampHeadMat.emissive.set("#ff9ec8");
      stringMat.emissiveIntensity = 2.2;
      stringMat.emissive.set("#ffb060");
      flameMat.emissive.set("#ffb060");
      flShadeMat.emissive.set("#ff9ec8");
      flShadeMat.color.set("#f8c0dc");
      winMat.map = winTex;
      screenLight.color.set("#ff9ec8");
      screenLight.intensity = 6;
    } else {
      scene.background = new THREE.Color("#f5e0ec");
      fog.color.set("#f5e0ec");
      ambient.color.set("#fff0f6");
      ambient.intensity = 1.6;
      hemi.color.set("#ffe8f2");
      hemi.groundColor.set("#e0c0d4");
      hemi.intensity = 1.0;
      key.color.set("#fff6fa");
      key.intensity = 2.6;
      lampIntensity = 2;
      wallMat.color.set("#e8d0e0");
      floorMat.color.set("#d4b0c4");
      woodMat.color.set("#f0b8d0");
      legMat.color.set("#d090b0");
      trimMat.color.set("#e0c0d4");
      frameMatWin.color.set("#c0a0b8");
      frameMat.color.set("#f0b0cc");
      lampHeadMat.emissiveIntensity = 0;
      stringMat.emissiveIntensity = 0.4;
      stringMat.emissive.set("#ffd0a0");
      flameMat.emissiveIntensity = 0.3;
      flameMat.emissive.set("#ffd0a0");
      flShadeMat.emissiveIntensity = 0;
      flShadeMat.color.set("#f0c8dc");
      winMat.map = winDayTex;
      screenLight.color.set("#ffd0e0");
      screenLight.intensity = 3;
    }
    winMat.needsUpdate = true;
  };

  return { scene, camera, update, setTheme };
}
