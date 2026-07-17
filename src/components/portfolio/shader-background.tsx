"use client";

import * as React from "react";

/**
 * Diamond-vignette shader background.
 *
 * A full-viewport WebGL layer that darkens the page edges following a diamond
 * (rhombus) falloff, leaving the centre lighter — recreating the "shader" look
 * the user liked. Drawn ONCE per resize (it's static), so it costs ~zero CPU
 * after setup. The GPU just holds the texture.
 *
 * Compatibility ladder:
 *   1. WebGL2  (preferred)
 *   2. WebGL1  (fallback)
 *   3. CSS radial-gradient diamond vignette (final fallback — no WebGL)
 *
 * Respects prefers-reduced-motion (the effect is static anyway).
 */
export function ShaderBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Try WebGL2, then WebGL1. If neither, leave the canvas empty — the CSS
    // fallback class on the canvas provides the vignette via a radial-gradient.
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: true });
    const glCtx = gl ?? canvas.getContext("webgl", { antialias: false, alpha: true });

    if (!glCtx) {
      // CSS fallback already applied via className; nothing more to do.
      canvas.classList.add("shader-css-fallback");
      return;
    }
    const isWebGL2 = gl!.constructor.name === "WebGL2RenderingContext";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const vertexSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    // Fragment shader: diamond (Manhattan) distance from centre, aspect-correct,
    // smoothed into a darkening factor. Centre stays transparent (lighter page),
    // corners get a dark overlay. Monochrome blue-gray tint matches the theme.
    const fragmentSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_strength;
      uniform vec3 u_tint;

      void main() {
        // Normalised coords, centred, aspect-corrected so the diamond is
        // isotropic (a true rhombus on screen, not stretched).
        vec2 uv = gl_FragCoord.xy / u_res;
        vec2 p = uv - 0.5;
        p.x *= u_res.x / u_res.y;

        // Manhattan distance → iso-lines are diamonds. 0 at centre, up to
        // ~1.0 at the side midpoints, ~2.0 at corners (on the aspect grid).
        float d = abs(p.x) + abs(p.y);

        // Map the diamond into a 0..1 darkening factor: fully clear inside a
        // central diamond, ramping up toward the outer corners.
        float inner = 0.18;   // clear core
        float outer = 1.05;   // max darkening reached here
        float v = smoothstep(inner, outer, d);

        // Slight gamma for a softer midtone roll-off.
        v = pow(v, 1.35);

        float alpha = v * u_strength;
        gl_FragColor = vec4(u_tint, alpha);
      }
    `;

    const typeFor = (isGL2: boolean) =>
      isGL2 ? (glCtx as WebGL2RenderingContext).VERTEX_SHADER : (glCtx as WebGLRenderingContext).VERTEX_SHADER;

    const compile = (src: string, isFrag: boolean) => {
      const t = isFrag
        ? glCtx.createShader(glCtx.FRAGMENT_SHADER)
        : glCtx.createShader(glCtx.VERTEX_SHADER);
      if (!t) return null;
      glCtx.shaderSource(t, src);
      glCtx.compileShader(t);
      if (!glCtx.getShaderParameter(t, glCtx.COMPILE_STATUS)) {
        glCtx.deleteShader(t);
        return null;
      }
      return t;
    };

    const vs = compile(vertexSrc, false);
    const fs = compile(fragmentSrc, true);
    if (!vs || !fs) {
      canvas.classList.add("shader-css-fallback");
      return;
    }

    const program = glCtx.createProgram();
    if (!program) {
      canvas.classList.add("shader-css-fallback");
      return;
    }
    glCtx.attachShader(program, vs);
    glCtx.attachShader(program, fs);
    glCtx.linkProgram(program);
    if (!glCtx.getProgramParameter(program, glCtx.LINK_STATUS)) {
      canvas.classList.add("shader-css-fallback");
      return;
    }
    glCtx.useProgram(program);

    // Full-screen triangle pair (two triangles covering clip space).
    const positions = new Float32Array([
      -1, -1, 1, -1, -1, 1,
      -1, 1, 1, -1, 1, 1,
    ]);
    const buf = glCtx.createBuffer();
    glCtx.bindBuffer(glCtx.ARRAY_BUFFER, buf);
    glCtx.bufferData(glCtx.ARRAY_BUFFER, positions, glCtx.STATIC_DRAW);

    const aPos = glCtx.getAttribLocation(program, "a_pos");
    glCtx.enableVertexAttribArray(aPos);
    glCtx.vertexAttribPointer(aPos, 2, glCtx.FLOAT, false, 0, 0);

    const uRes = glCtx.getUniformLocation(program, "u_res");
    const uStrength = glCtx.getUniformLocation(program, "u_strength");
    const uTint = glCtx.getUniformLocation(program, "u_tint");

    // Tint: a very dark blue-gray that matches the page's cool tone, so the
    // darkened edges feel like a natural deepening rather than a black stain.
    const tint = [0.05, 0.07, 0.1];
    const strength = 0.55;

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      glCtx.viewport(0, 0, canvas.width, canvas.height);

      glCtx.clearColor(0, 0, 0, 0);
      glCtx.clear(glCtx.COLOR_BUFFER_BIT);

      glCtx.useProgram(program);
      glCtx.uniform2f(uRes, canvas.width, canvas.height);
      glCtx.uniform1f(uStrength, strength);
      glCtx.uniform3f(uTint, tint[0], tint[1], tint[2]);

      glCtx.bindBuffer(glCtx.ARRAY_BUFFER, buf);
      glCtx.vertexAttribPointer(aPos, 2, glCtx.FLOAT, false, 0, 0);
      glCtx.drawArrays(glCtx.TRIANGLES, 0, 6);
    };

    render();
    window.addEventListener("resize", render);

    return () => {
      window.removeEventListener("resize", render);
      glCtx.deleteProgram(program);
      glCtx.deleteShader(vs);
      glCtx.deleteShader(fs);
      glCtx.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="shader-canvas pointer-events-none fixed inset-0 z-0"
    />
  );
}
