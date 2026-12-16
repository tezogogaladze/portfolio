"use client";

import { useEffect, useRef } from "react";

// Sisyphus plate: a pen trace of the figure in "The Tragedy of Sisyphus"
// (Sapiens Verbum), the painting supplied as reference; rights not yet cleared.
// Data texture: red = line art (figure and golden-ratio construction),
// green = the figure's silhouette, which hides what lies behind him.
const ART_SRC = "/sisyphus.png";

// The boulder inside the plate (fractions of the plate).
const BOULDER = { x: 0.5988, y: 0.2518, r: 0.1518 };
// Background framing: the plate's place in the first viewport. Hero.tsx sets
// the introduction beside the drawing from these numbers; change both together.
const ART_CENTER = { x: 0.35, y: 0.468 };
const ART_SIZE = { ofHeight: 0.737, ofWidth: 0.46 };
// The background dots end at the top of the scroll cue's row, which Hero.tsx
// sets at the foot of the first viewport, 2.5rem tall; change both together.
const SCROLL_CUE_PX = 40;
// Plate framing (phones): the drawing fills ~80% of the plate, so the plate
// is drawn larger than its box to let the drawing fill the box instead.
const PLATE_FILL = 0.86;
const CELLS_ACROSS = 132; // dither cells across the plate
// The figure's character grid follows the cursor by this share of its offset
// from the canvas centre, as in the reference scene.
const GLYPH_TRACK = 0.47;

// Character ramp for the figure, light to dense (two blanks, as in the reference).
const GLYPHS = [" ", " ", ".", ":", "-", "=", "+", "*", "#", "%", "@"];
const GLYPH_PX = 48;

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uRes;         // canvas, device px
uniform float uFrameH;     // first-viewport height, device px
uniform float uDotsEnd;    // where the background dots end, device px from the top
uniform float uTime;       // seconds
uniform vec3 uArt;         // plate top-left x, y and size, device px
uniform vec3 uBoulder;     // boulder centre x, y and radius, device px
uniform float uCell;       // dither cell, device px
uniform vec2 uGlyphOrigin; // origin of the figure's character grid
uniform float uPlate;      // 1 when the canvas is the plate alone (phones)
uniform float uAtlasLod;
uniform sampler2D uArtTex;
uniform sampler2D uAtlasTex;

out vec4 outColor;

const float PI = 3.14159265;
const float GLYPHS = ${GLYPHS.length}.0;
const float HALFTONE_GRAY = 0.616;
// Motion as the reference scene runs it: each layer's clock gains its speed
// every frame at 60 fps (dots 0.03, sphere 0.5); uTime is in seconds.
const float DOT_CLOCK = 0.03 * 60.0;
const float SPHERE_CLOCK = 0.5 * 60.0;

// Rotations written as the reference scene writes them.
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c); }
mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c); }
mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0); }

bool inPlate(vec2 uv) {
  return all(greaterThanEqual(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
}

// Dot pattern: 28.6 rows per frame height, turned 172 degrees, 40% of mid-grey.
float pattern(vec2 p) {
  float spacing = uFrameH / 28.6;
  vec2 st = (p - vec2(0.713 * uRes.x, 0.327 * uFrameH)) / spacing;
  float a = 0.4779 * 2.0 * PI;
  st = mat2(cos(a), -sin(a), sin(a), cos(a)) * st;
  // The dots drift along the turned grid: the reference's st.y -= t * 0.05,
  // with y flipped here.
  st.y += uTime * DOT_CLOCK * 0.05;
  float d = length(fract(st) - 0.5);
  float aa = 1.0 / spacing;
  return (1.0 - smoothstep(0.09 - aa, 0.09 + aa, d)) * HALFTONE_GRAY * 0.4;
}

float field(vec2 p) {
  float f = pattern(p);
  if (uPlate > 0.5) {
    f *= 1.0 - smoothstep(0.36, 0.5, length(p / uRes - 0.5));
  } else {
    // Full strength down to the scroll cue, ending a cell above its row.
    f *= 1.0 - smoothstep(uDotsEnd - uCell, uDotsEnd, p.y);
  }
  return f;
}

// The boulder, after the reference scene's glass sphere. Its skin is a unit
// sphere in a turning frame, pushed out along (1,1,1) by stripes, and lit
// from the dots behind it. Each cell takes the reference camera's ray, meets
// the skin and reads its normal there as the reference does, so the stripes
// tilt the light. That light is the dot field refracted at twelve strengths
// per colour and averaged, which smears the dots into soft bands.
const float BALL_UV = 0.17058;     // the reference sphere's radius, in frame heights
const float BALL_K = 1.01 / 0.254; // frame units to the sphere's own
// The reference turns its stripes to (1,0,1), but its untwisted twist still
// swaps y and z first, so they run along (1,1,0) of the turning frame.
const vec3 STRIPES = 40.0 * vec3(0.70710678, 0.70710678, 0.0);
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
const vec3 DISPERSION = vec3(0.03, 0.06, 0.1) * 0.3;

float skin(vec3 p, mat3 m, float aspect) {
  vec3 a = m * (BALL_K * vec3(p.x * aspect, p.yz));
  return length(a + 0.00525 * abs(sin(dot(STRIPES, a)))) - 1.0;
}

// The dots seen along a refracted ray. Off the frame the reference repeats
// the frame's edge, as its texture clamps there.
float seen(vec2 q, vec3 r, vec2 frame) {
  return pattern(clamp(q + vec2(-r.x, r.y) * frame, vec2(0.5), frame - 0.5));
}

float boulder(vec2 q, out bool inside) {
  vec2 d = (q - uBoulder.xy) / uBoulder.z;
  inside = dot(d, d) < 1.0;
  if (!inside) return 0.0;

  vec2 frame = vec2(uRes.x, uFrameH);
  float aspect = frame.x / frame.y;
  float t = uTime * SPHERE_CLOCK * 0.02;
  mat3 m = rotX(-0.49 * t) * rotY(1.01 * t) * rotZ(2.76523) * rotY(1.35494) * rotX(-8.62342);

  // The ray, and where it meets the skin: the reference stops its march
  // about 1.2% outside the unit sphere.
  vec3 ro = vec3(0.0, 0.0, -4.25);
  vec3 rd = vec3(vec2(d.x / aspect, -d.y) * BALL_UV * 0.17633, 0.5);
  vec3 o = BALL_K * ro;
  vec3 b = BALL_K * vec3(rd.x * aspect, rd.yz);
  float ob = dot(o, b);
  float bb = dot(b, b);
  float hit = (-ob - sqrt(max(ob * ob - bb * (dot(o, o) - 1.024), 0.0))) / bb;
  vec3 p = ro + hit * rd;
  vec2 e = vec2(0.002, -0.002);
  vec3 n = normalize(e.xyy * skin(p + e.xyy, m, aspect) + e.yyx * skin(p + e.yyx, m, aspect)
                   + e.yxy * skin(p + e.yxy, m, aspect) + e.xxx * skin(p + e.xxx, m, aspect));

  vec3 light = vec3(0.0);
  for (int i = 0; i < 12; i++) {
    vec3 ior = 1.0 / (1.125 + float(i) / 12.0 * DISPERSION);
    light += vec3(seen(q, refract(rd, n, ior.r), frame),
                  seen(q, refract(rd, n, ior.g), frame),
                  seen(q, refract(rd, n, ior.b), frame));
  }
  float fres = pow(1.0 - abs(dot(rd, n)), 8.0) * 0.5;
  vec3 halfway = normalize(vec3(-0.46265, 0.61211, -3.0) + rd);
  float spec = pow(max(dot(n, halfway), 0.0), 32.01) * 0.5;
  return dot(LUMA, light) / 12.0 + fres + spec;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);

  // Background and boulder, redrawn as halftone circles on the plate's grid.
  vec2 hc = uArt.xy + (floor((p - uArt.xy) / uCell) + 0.5) * uCell;
  bool inBoulder;
  float lum = boulder(hc, inBoulder);
  if (!inBoulder) lum = field(hc);
  vec2 huv = (hc - uArt.xy) / uArt.z;
  if (inPlate(huv)) lum *= 1.0 - textureLod(uArtTex, huv, 0.0).g;
  float idx = clamp(floor(lum * 9.0 * 5.22), 0.0, 8.0);
  float radius = idx * 0.05 * uCell;
  float circle = step(0.5, idx) * (1.0 - smoothstep(radius - 0.6, radius + 0.6, length(p - hc)));
  float color = 0.92 * HALFTONE_GRAY * circle;

  // The figure: each cell its line touches becomes a character from the
  // ramp, over a dimmed copy of the drawing. Cells read the plate at half
  // resolution, as the reference scene's 500 px texture was read, so the
  // characters bead along every line rather than only where one is hit.
  vec2 fg = (p - uGlyphOrigin) / uCell;
  vec2 fc = uGlyphOrigin + (floor(fg) + 0.5) * uCell;
  vec2 fuv = (fc - uArt.xy) / uArt.z;
  float v = inPlate(fuv) ? textureLod(uArtTex, fuv, 1.0).r : 0.0;
  if (v > 0.002) {
    float gi = clamp(floor(v * GLYPHS * 5.66), 0.0, GLYPHS - 1.0);
    float si = clamp(floor(v * GLYPHS), 0.0, GLYPHS - 1.0);
    vec2 cuv = fract(fg);
    float glyph = smoothstep(0.0, 1.0, textureLod(uAtlasTex, vec2((gi + cuv.x) / GLYPHS, cuv.y), uAtlasLod).r);
    float tint = clamp((v - si * 0.04) * 1.4, 0.0, 1.0);
    vec2 puv = (p - uArt.xy) / uArt.z;
    // Biased one mip level sharper: when the plate shows smaller than its
    // texture, the default level would blur the hatching into gray.
    float crisp = inPlate(puv) ? texture(uArtTex, puv, -1.0).r : 0.0;
    color = (1.0 - v) * color + 0.44 * crisp + 0.56 * glyph * tint;
  }

  outColor = vec4(vec3(min(color, 1.0)), 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    return null;
  }
  return shader;
}

function buildAtlas(fontFamily: string) {
  const canvas = document.createElement("canvas");
  canvas.width = GLYPH_PX * GLYPHS.length;
  canvas.height = GLYPH_PX;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `500 ${GLYPH_PX * 0.85}px ${fontFamily}`;
  GLYPHS.forEach((glyph, i) => {
    ctx.fillText(glyph, i * GLYPH_PX + GLYPH_PX / 2, GLYPH_PX * 0.54);
  });
  return canvas;
}

function upload(gl: WebGL2RenderingContext, source: TexImageSource) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
}

type Framing = "background" | "plate";

export default function SisyphusScene({ framing = "background" }: { framing?: Framing }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    let disposed = false;
    let started = false;
    let teardown = () => {};

    // Only the instance that is displayed starts; a hidden one has no size.
    async function start() {
      started = true;
      const gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      });
      const vs = gl && compile(gl, gl.VERTEX_SHADER, VERTEX);
      const fs = gl && compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      if (!gl || !vs || !fs) {
        canvas.classList.add("stars-bg");
        return;
      }
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.useProgram(program);
      const u = (name: string) => gl.getUniformLocation(program, name);

      const fontFamily = getComputedStyle(canvas).fontFamily;
      const art = new Image();
      art.src = ART_SRC;
      await Promise.all([art.decode(), document.fonts.load(`500 48px ${fontFamily}`)]);
      if (disposed) return;

      // The plate is data, not a picture: upload its channels untouched.
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.activeTexture(gl.TEXTURE0);
      const artTexture = upload(gl, art);
      gl.activeTexture(gl.TEXTURE1);
      const atlasTexture = upload(gl, buildAtlas(fontFamily));
      gl.uniform1i(u("uArtTex"), 0);
      gl.uniform1i(u("uAtlasTex"), 1);
      gl.uniform1f(u("uPlate"), framing === "plate" ? 1 : 0);

      let time = 0; // seconds of motion
      const glyph = { x: 0, y: 0 }; // the character grid's origin at rest
      const track = { x: 0, y: 0 }; // its offset from following the cursor
      const draw = () => {
        gl.uniform1f(u("uTime"), time);
        gl.uniform2f(u("uGlyphOrigin"), glyph.x + track.x, glyph.y + track.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const layout = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);

        let frameH: number;
        let size: number;
        let x: number;
        let y: number;
        if (framing === "plate") {
          frameH = canvas.height;
          size = Math.min(canvas.width, canvas.height) / PLATE_FILL;
          x = (canvas.width - size) / 2;
          y = (canvas.height - size) / 2;
        } else {
          const viewH = Math.min(h, window.innerHeight);
          frameH = viewH * dpr;
          size = Math.min(viewH * ART_SIZE.ofHeight, w * ART_SIZE.ofWidth) * dpr;
          x = w * ART_CENTER.x * dpr - size / 2;
          y = viewH * ART_CENTER.y * dpr - size / 2;
        }
        const cell = size / CELLS_ACROSS;
        gl.uniform2f(u("uRes"), canvas.width, canvas.height);
        gl.uniform1f(u("uFrameH"), frameH);
        gl.uniform1f(u("uDotsEnd"), frameH - SCROLL_CUE_PX * dpr);
        gl.uniform3f(u("uArt"), x, y, size);
        gl.uniform3f(u("uBoulder"), x + BOULDER.x * size, y + BOULDER.y * size, BOULDER.r * size);
        gl.uniform1f(u("uCell"), cell);
        gl.uniform1f(u("uAtlasLod"), Math.max(0, Math.log2(GLYPH_PX / cell) - 0.5));
        glyph.x = x;
        glyph.y = y;
        draw();
      };

      const resizeObserver = new ResizeObserver(layout);
      resizeObserver.observe(canvas);
      layout();
      canvas.style.opacity = "1";

      // Motion runs while the scene is on screen and reduced motion is off.
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      let onScreen = true;
      let raf = 0;
      let last = 0;
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (last && now - last < 1000 / 60 - 1) return; // the reference runs at 60 fps
        time += last ? Math.min(now - last, 100) / 1000 : 0;
        last = now;
        draw();
      };
      const run = () => {
        const go = onScreen && !reduced.matches;
        if (go && !raf) {
          last = 0;
          raf = requestAnimationFrame(frame);
        } else if (!go && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      };
      const follow = (e: PointerEvent) => {
        if (reduced.matches) return;
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        if (px < 0 || py < 0 || px > r.width || py > r.height) return;
        const dpr = canvas.width / r.width;
        track.x = GLYPH_TRACK * (px - r.width / 2) * dpr;
        track.y = GLYPH_TRACK * (py - r.height / 2) * dpr;
      };
      const visibility = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        run();
      });
      visibility.observe(canvas);
      reduced.addEventListener("change", run);
      // Only the large-screen scene follows the cursor; the phone plate has none.
      if (framing === "background") {
        window.addEventListener("pointermove", follow, { passive: true });
      }

      teardown = () => {
        cancelAnimationFrame(raf);
        visibility.disconnect();
        window.removeEventListener("pointermove", follow);
        reduced.removeEventListener("change", run);
        resizeObserver.disconnect();
        gl.deleteTexture(artTexture);
        gl.deleteTexture(atlasTexture);
        gl.deleteProgram(program);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    }

    const sizeWatch = new ResizeObserver(() => {
      if (!started && canvas.clientWidth > 0) {
        sizeWatch.disconnect();
        start();
      }
    });
    sizeWatch.observe(canvas);

    return () => {
      disposed = true;
      sizeWatch.disconnect();
      teardown();
    };
  }, [framing]);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full opacity-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none"
    />
  );
}
