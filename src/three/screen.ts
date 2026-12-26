// Procedural "monitor screen" renderer: draws Sravya's portfolio content
// onto a 2D canvas that is then used as a texture on the 3D monitor.

export interface ScreenHandle {
  canvas: HTMLCanvasElement;
  update: (dt: number, elapsed: number) => void;
}

const W = 1280;
const H = 800;

const ROLES = [
  "Full-stack developer",
  "IoT tinkerer",
  "Computer Science student",
  "CTF player",
];

const TERMINAL_LINES: { cmd: string; out?: string }[] = [
  { cmd: "whoami", out: "sravya.isukapatla" },
  { cmd: "ls ./projects", out: "ShopLocal  CareConnect  cloud-deploy  flutter-events" },
  { cmd: "cat stack.txt", out: "React · Node · Flutter · MQTT · Docker · Firebase" },
  { cmd: "echo $status", out: "open to work  ·  true" },
];

const PROJECTS = ["ShopLocal", "CareConnect", "Cloud Deploy", "Flutter Events"];
const SOCIALS = ["github.com/1651-user", "linkedin.com/in/sravya-isukapatla", "sravyaisukapatla@gmail.com"];

const COLORS = {
  bgTop: "#1a0f24",
  bgBottom: "#2e1840",
  bar: "#241430",
  text: "#ffeef5",
  dim: "#d4a0b8",
  faint: "#8a6080",
  accent: "#ff8fb8",
  coral: "#ff6b9a",
  green: "#7ddea8",
  yellow: "#ffd23f",
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function createScreen(): ScreenHandle {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // timing state
  let roleIndex = 0;
  let roleChar = 0;
  let roleDeleting = false;
  let roleTimer = 0;

  let termLine = 0;
  let termChar = 0;
  let termTimer = 0;

  function typeRole(dt: number) {
    const current = ROLES[roleIndex];
    roleTimer -= dt;
    if (roleTimer > 0) return;
    const speed = roleDeleting ? 0.05 : 0.08;
    roleTimer = speed;

    if (!roleDeleting) {
      roleChar++;
      if (roleChar >= current.length) {
        roleDeleting = true;
        roleTimer = 1.1;
      }
    } else {
      roleChar--;
      if (roleChar <= 0) {
        roleChar = 0;
        roleDeleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        roleTimer = 0.35;
      }
    }
  }

  function typeTerminal(dt: number) {
    const line = TERMINAL_LINES[termLine];
    const full = line.cmd + (line.out ? "   " + line.out : "");
    termTimer -= dt;
    if (termTimer > 0) return;
    termTimer = 0.012;
    termChar++;
    if (termChar > full.length + 6) {
      termChar = 0;
      termLine = (termLine + 1) % TERMINAL_LINES.length;
      termTimer = 0.5;
    }
  }

  function draw(elapsed: number) {
    // background
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, COLORS.bgTop);
    g.addColorStop(1, COLORS.bgBottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // subtle grid
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // ---- top bar ----
    ctx.fillStyle = COLORS.bar;
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fillRect(0, 56, W, 1);

    const dots = [COLORS.coral, COLORS.yellow, COLORS.green];
    dots.forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(30 + i * 24, 28, 7, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    ctx.fillStyle = COLORS.dim;
    ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("sravya.dev", 104, 34);

    const ow = "Open to work";
    ctx.font = "600 17px system-ui, -apple-system, sans-serif";
    const owWidth = ctx.measureText(ow).width;
    roundRect(ctx, W - owWidth - 64, 18, owWidth + 34, 28, 14);
    ctx.fillStyle = "rgba(52,211,153,0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(52,211,153,0.4)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W - owWidth - 50, 32, 5, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.green;
    ctx.fill();
    ctx.fillStyle = "#b8f0d4";
    ctx.fillText(ow, W - owWidth - 38, 39);

    // ---- hero block ----
    const lx = 120;
    ctx.textAlign = "left";

    ctx.fillStyle = COLORS.coral;
    ctx.font = "700 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("Hi, I'm", lx, 190);

    ctx.fillStyle = COLORS.text;
    ctx.font = "800 92px system-ui, -apple-system, sans-serif";
    ctx.fillText("Sravya", lx, 290);
    ctx.fillText("Isukapatla", lx, 380);

    const roleText = ROLES[roleIndex].slice(0, roleChar);
    ctx.fillStyle = COLORS.accent;
    ctx.font = "600 30px system-ui, -apple-system, sans-serif";
    ctx.fillText(roleText, lx, 440);

    if (Math.floor(elapsed * 2.4) % 2 === 0) {
      const cursorX = lx + ctx.measureText(roleText).width + 6;
      ctx.fillStyle = COLORS.accent;
      ctx.fillRect(cursorX, 414, 3, 30);
    }

    // ---- terminal window ----
    const tw = 640;
    const th = 200;
    const tx = lx;
    const ty = 500;
    roundRect(ctx, tx, ty, tw, th, 14);
    ctx.fillStyle = "rgba(26,12,36,0.78)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = COLORS.faint;
    ctx.font = "600 16px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("— terminal —", tx + 24, ty + 40);

    ctx.font = "500 21px ui-monospace, SFMono-Regular, Menlo, monospace";
    let tyy = ty + 84;
    for (let i = 0; i <= termLine && i < TERMINAL_LINES.length; i++) {
      const line = TERMINAL_LINES[i];
      const full = line.cmd + (line.out ? "   " + line.out : "");
      const remaining = i === termLine ? full.slice(0, termChar) : full;
      if (remaining.length === 0) break;
      ctx.fillStyle = COLORS.green;
      ctx.fillText("$", tx + 24, tyy);
      ctx.fillStyle = COLORS.text;
      ctx.fillText(remaining, tx + 52, tyy);
      tyy += 34;
    }
    if (Math.floor(elapsed * 2.4) % 2 === 0) {
      const curX = tx + 52 + ctx.measureText(TERMINAL_LINES[termLine].cmd.slice(0, termChar)).width;
      const curY = ty + 84 + termLine * 34;
      ctx.fillStyle = COLORS.text;
      ctx.fillRect(curX, curY - 18, 3, 22);
    }

    // ---- projects chips (right column) ----
    const rx = tx + tw + 48;
    ctx.fillStyle = COLORS.faint;
    ctx.font = "700 16px system-ui, -apple-system, sans-serif";
    ctx.fillText("SELECTED WORK", rx, 520);
    PROJECTS.forEach((p, i) => {
      const py = 552 + i * 46;
      roundRect(ctx, rx, py - 28, 300, 34, 10);
      ctx.fillStyle = "rgba(255,143,184,0.1)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,143,184,0.28)";
      ctx.stroke();
      ctx.fillStyle = COLORS.accent;
      ctx.beginPath();
      ctx.arc(rx + 18, py - 11, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = COLORS.text;
      ctx.font = "600 19px system-ui, -apple-system, sans-serif";
      ctx.fillText(p, rx + 32, py - 5);
    });

    // ---- socials footer ----
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.fillRect(0, H - 60, W, 60);
    ctx.fillStyle = COLORS.faint;
    ctx.font = "500 17px ui-monospace, SFMono-Regular, Menlo, monospace";
    let sx = 40;
    SOCIALS.forEach((s) => {
      ctx.fillStyle = COLORS.dim;
      ctx.fillText(s, sx, H - 26);
      sx += ctx.measureText(s).width + 40;
      ctx.fillStyle = COLORS.faint;
      ctx.fillText("·", sx - 20, H - 26);
    });

    // vignette
    const v = ctx.createRadialGradient(W / 2, H / 2, H / 2, W / 2, H / 2, H);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = "left";
  }

  function update(dt: number, elapsed: number) {
    typeRole(dt);
    typeTerminal(dt);
    draw(elapsed);
  }

  return { canvas, update };
}
