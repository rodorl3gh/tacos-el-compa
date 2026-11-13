import * as THREE from "/vendor/three.module.js";

const canvas = document.getElementById("hero3d");
const hero = canvas ? canvas.closest("section") : null;

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function hayWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function texturaGlow(color) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, color);
  g.addColorStop(0.45, color.replace("1)", "0.35)"));
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function texturaSombra() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 64, 0, 128, 64, 120);
  g.addColorStop(0, "rgba(0,0,0,0.55)");
  g.addColorStop(0.6, "rgba(0,0,0,0.22)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.save();
  ctx.translate(128, 64);
  ctx.scale(1, 0.5);
  ctx.translate(-128, -64);
  ctx.fillRect(0, 0, 256, 128);
  ctx.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function montar() {
  if (!canvas || !hero || !hayWebGL()) return;
  if (window.__tacoHeroMontado) return;
  window.__tacoHeroMontado = true;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camara.position.set(0, 0, 7);

  const mundo = new THREE.Group();
  escena.add(mundo);

  const cargador = new THREE.TextureLoader();
  const config = () => {
    const movil = window.innerWidth < 640;
    return {
      movil,
      objetos: [
        { src: "/hero/hero-taco.webp", alto: 2.45, x: 2.55, y: 0.12, z: 0.1, fase: 0 },
      ],
    };
  };

  const cfg = config();
  const tacos = [];

  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 4.4),
    new THREE.MeshBasicMaterial({
      map: texturaGlow("rgba(245,140,32,1)"),
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  glow.position.set(3.2, -0.2, -2.4);
  mundo.add(glow);

  cfg.objetos.forEach((o, i) => {
    if (cfg.movil && i > 0) return;
    cargador.load(o.src, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      const rel = tex.image.width / tex.image.height;
      const alto = cfg.movil ? 1.9 : o.alto;
      const geo = new THREE.PlaneGeometry(alto * rel, alto);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.02,
        depthWrite: false,
      });
      const malla = new THREE.Mesh(geo, mat);
      malla.position.set(cfg.movil ? 1.25 : o.x, cfg.movil ? 0.1 : o.y, o.z);
      malla.userData = { baseX: malla.position.x, baseY: malla.position.y, fase: o.fase, giro: (i === 0 ? 1 : 0.5) };
      malla.renderOrder = 2 - i;
      mundo.add(malla);
      tacos.push(malla);

      if (i === 0) {
        const sombra = new THREE.Mesh(
          new THREE.PlaneGeometry(alto * rel * 0.95, alto * 0.32),
          new THREE.MeshBasicMaterial({
            map: texturaSombra(),
            transparent: true,
            opacity: 0.5,
            depthWrite: false,
          })
        );
        sombra.position.set(malla.position.x, malla.position.y - alto * 0.52, o.z - 0.05);
        sombra.renderOrder = 0;
        mundo.add(sombra);
      }
    });
  });

  const totalParticulas = window.innerWidth < 640 ? 40 : 110;
  const posiciones = new Float32Array(totalParticulas * 3);
  for (let i = 0; i < totalParticulas; i++) {
    posiciones[i * 3] = (Math.random() - 0.3) * 8;
    posiciones[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
    posiciones[i * 3 + 2] = Math.random() * 2 - 2;
  }
  const geoParticulas = new THREE.BufferGeometry();
  geoParticulas.setAttribute("position", new THREE.BufferAttribute(posiciones, 3));
  const particulas = new THREE.Points(
    geoParticulas,
    new THREE.PointsMaterial({
      color: 0xf4c542,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  );
  mundo.add(particulas);

  let px = 0;
  let py = 0;
  let objetivoX = 0;
  let objetivoY = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  const ajustar = () => {
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
  };

  let visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.01 }).observe(hero);
  }

  const reloj = new THREE.Clock();
  let raf = 0;
  let vivo = true;

  const dibujar = (t) => {
    const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.clientHeight)));

    tacos.forEach((m, i) => {
      const u = m.userData;
      m.position.y = u.baseY + Math.sin(t * 0.9 + u.fase) * 0.07 + p * 0.35 * (i === 0 ? -1 : -0.4);
      m.rotation.z = Math.sin(t * 0.35 + u.fase) * 0.035;
      m.rotation.y = Math.sin(t * 0.25 + u.fase) * 0.12 * u.giro + (px * 0.05 * u.giro);
    });

    mundo.position.y = -p * 0.5;
    mundo.rotation.z = p * 0.03;

    objetivoX = px * 0.16;
    objetivoY = -py * 0.1;
    mundo.rotation.y += (objetivoX - mundo.rotation.y) * 0.04;
    mundo.position.x += (objetivoY - mundo.position.x) * 0.02;

    particulas.rotation.z = t * 0.01;

    renderer.render(escena, camara);
  };

  const correr = () => {
    if (!vivo || raf) return;
    reloj.start();
    const bucle = () => {
      raf = 0;
      if (!vivo) return;
      if (!visible) {
        raf = requestAnimationFrame(bucle);
        return;
      }
      dibujar(reloj.getElapsedTime());
      raf = requestAnimationFrame(bucle);
    };
    bucle();
  };

  ajustar();

  if (reduce) {
    dibujar(0);
    window.addEventListener("resize", () => {
      ajustar();
      dibujar(0);
    });
  } else {
    correr();
    window.addEventListener("resize", ajustar);
  }

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    vivo = false;
    canvas.style.display = "none";
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', montar, { once: true });
} else {
  montar();
}
