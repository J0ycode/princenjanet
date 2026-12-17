import * as THREE from "three";

function canvas(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const ctx = el.getContext("2d");
  if (ctx) draw(ctx);
  const tex = new THREE.CanvasTexture(el);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(...repeat);
  }
  return tex;
}

/** Stained glass: a haloed figure framed by jewel-coloured panes. */
export function stainedGlassTexture(seed: number) {
  const palettes = [
    ["#1f4fa8", "#c4232f", "#e8b730", "#2f8a4c", "#7a2fa0"],
    ["#c4232f", "#1f4fa8", "#f1c94a", "#178c8c", "#9b3fb4"],
  ];
  const pal = palettes[seed % palettes.length];
  return canvas(128, 320, (c) => {
    c.fillStyle = "#0d0a08";
    c.fillRect(0, 0, 128, 320);
    for (let y = 0; y < 320; y += 22) {
      for (let x = 0; x < 128; x += 22) {
        c.fillStyle = pal[((x / 22 + y / 22 + seed) % pal.length) | 0];
        c.globalAlpha = 0.75 + Math.random() * 0.25;
        c.beginPath();
        c.moveTo(x + 2 + Math.random() * 4, y + 2);
        c.lineTo(x + 20, y + 2 + Math.random() * 4);
        c.lineTo(x + 18 - Math.random() * 4, y + 20);
        c.lineTo(x + 2, y + 18 - Math.random() * 4);
        c.fill();
      }
    }
    c.globalAlpha = 1;
    c.strokeStyle = "#ffe07a";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(64, 106, 28, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = "#f3d9a4";
    c.beginPath();
    c.ellipse(64, 110, 16, 18, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = pal[0];
    c.fillRect(44, 130, 40, 120);
  });
}

/** Soft round glow used for candle flames. */
export function glowTexture() {
  return canvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,244,214,1)");
    g.addColorStop(0.25, "rgba(255,200,110,.75)");
    g.addColorStop(1, "rgba(255,160,60,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}

/** Photo texture cut from the couple's own reference photos in /public/textures. */
export function photoTexture(url: string, repeat?: [number, number], mirror = false, color = true) {
  const tex = new THREE.TextureLoader().load(url);
  tex.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  if (repeat) tex.repeat.set(...repeat);
  if (mirror) {
    tex.repeat.x = -tex.repeat.x;
    tex.offset.x = 1;
  }
  return tex;
}

export type Surface = { map: THREE.Texture; normalMap: THREE.Texture };

/** CC0 Poly Haven material (colour + OpenGL normal map) from /public/textures/ph. */
export function surface(id: string, repeat: [number, number]): Surface {
  return {
    map: photoTexture(`/betrothal/textures/ph/${id}_diff.jpg`, repeat),
    normalMap: photoTexture(`/betrothal/textures/ph/${id}_nor_gl.jpg`, repeat, false, false),
  };
}
