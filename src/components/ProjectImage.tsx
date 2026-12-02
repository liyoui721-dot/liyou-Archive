import { useEffect, useRef, type PointerEvent } from 'react';
import { motion as animated, type MotionValue } from 'motion/react';

const REFRACTION_RADIUS = 0.8;
const HOVER_INTENSITY = 1.15;

const vertex = `
attribute vec2 position;
varying vec2 frameUV;
void main() {
  frameUV = position * .5 + .5;
  gl_Position = vec4(position, 0., 1.);
}`;

const fragment = `
precision mediump float;
varying vec2 frameUV;
uniform sampler2D photo;
uniform vec2 cursor;
uniform vec2 crop;
uniform float bend;
void main() {
  vec2 delta = frameUV - cursor;
  const float radius = ${REFRACTION_RADIUS};
  float distanceSquared = dot(delta, delta) / (radius * radius);
  float refraction = 1. / (1. + bend * distanceSquared * distanceSquared);
  vec2 warped = cursor + delta * refraction;
  warped = .5 + (warped - .5) * (1. - .14 * bend);
  vec2 uv = (warped - .5) * crop + .5;
  if (any(lessThan(uv, vec2(0.))) || any(greaterThan(uv, vec2(1.)))) {
    gl_FragColor = vec4(0., 0., 0., 1.);
  } else {
    gl_FragColor = texture2D(photo, uv);
  }
}`;

function createGlass(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (!program || !buffer || !texture) return null;

  const shaders = [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const;

  for (const [type, source] of shaders) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  const dispose = () => {
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  } catch {
    dispose();
    return null;
  }

  const cursor = gl.getUniformLocation(program, 'cursor');
  const crop = gl.getUniformLocation(program, 'crop');
  const bend = gl.getUniformLocation(program, 'bend');

  return {
    draw(x: number, y: number, strength: number) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const pixelRatio = Math.min(window.devicePixelRatio, 1.5);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        gl.viewport(0, 0, pixelWidth, pixelHeight);
      }

      const ratio = width / height / (image.naturalWidth / image.naturalHeight);
      gl.uniform2f(crop, Math.min(1, ratio), Math.min(1, 1 / ratio));
      gl.uniform2f(cursor, x, y);
      gl.uniform1f(bend, strength);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose,
  };
}

function createCanvasGlass(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const context = canvas.getContext('2d');
  const source = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!context || !source) return null;
  let input: Uint8ClampedArray | undefined;
  let output: ImageData | undefined;

  return {
    draw(x: number, y: number, strength: number) {
      const width = Math.min(320, Math.round(canvas.clientWidth));
      const height = Math.round(width * canvas.clientHeight / canvas.clientWidth);
      if (!width || !height) return;
      if (!input || !output || canvas.width !== width || canvas.height !== height) {
        canvas.width = source.canvas.width = width;
        canvas.height = source.canvas.height = height;
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const imageWidth = image.naturalWidth * scale;
        const imageHeight = image.naturalHeight * scale;
        source.fillStyle = '#000';
        source.fillRect(0, 0, width, height);
        source.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);
        input = source.getImageData(0, 0, width, height).data;
        output = context.createImageData(width, height);
      }

      const cursorY = 1 - y;
      const inverseRadiusSquared = 1 / (REFRACTION_RADIUS * REFRACTION_RADIUS);
      const zoom = 1 - .14 * strength;
      for (let row = 0; row < height; row++) {
        const dy = row / height - cursorY;
        for (let column = 0; column < width; column++) {
          const dx = column / width - x;
          const distanceSquared = (dx * dx + dy * dy) * inverseRadiusSquared;
          const refraction = 1 / (1 + strength * distanceSquared * distanceSquared);
          const sampleX = .5 + (x + dx * refraction - .5) * zoom;
          const sampleY = .5 + (cursorY + dy * refraction - .5) * zoom;
          const u = Math.min(width - 1, Math.max(0, Math.round(sampleX * width)));
          const v = Math.min(height - 1, Math.max(0, Math.round(sampleY * height)));
          const from = (v * width + u) * 4;
          const to = (row * width + column) * 4;
          output.data[to] = input[from];
          output.data[to + 1] = input[from + 1];
          output.data[to + 2] = input[from + 2];
          output.data[to + 3] = 255;
        }
      }

      context.putImageData(output, 0, 0);
    },
    dispose() {},
  };
}

export default function ProjectImage({ source, alt = '', offset }: {
  source: string;
  alt?: string;
  offset?: MotionValue<string>;
}) {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<HTMLCanvasElement>(null);
  const activeCanvas = useRef<HTMLCanvasElement | null>(null);
  const glass = useRef<ReturnType<typeof createGlass>>(null);
  const motion = useRef({ x: .5, y: .5, nextX: .5, nextY: .5, strength: 0, active: false, frame: 0 });

  useEffect(() => {
    const surface = canvas.current;
    const state = motion.current;
    const resetGlass = () => {
      cancelAnimationFrame(state.frame);
      state.frame = 0;
      state.active = false;
      glass.current?.dispose();
      glass.current = null;
      if (activeCanvas.current) activeCanvas.current.style.opacity = '0';
      activeCanvas.current = null;
    };
    surface?.addEventListener('webglcontextlost', resetGlass);
    return () => {
      surface?.removeEventListener('webglcontextlost', resetGlass);
      resetGlass();
    };
  }, [source]);

  function render() {
    const state = motion.current;
    const strength = state.active ? HOVER_INTENSITY : 0;
    state.x += (state.nextX - state.x) * .15;
    state.y += (state.nextY - state.y) * .15;
    state.strength += (strength - state.strength) * .12;
    glass.current?.draw(state.x, state.y, state.strength);

    if (Math.abs(state.strength - strength) + Math.abs(state.x - state.nextX) + Math.abs(state.y - state.nextY) > .003) {
      state.frame = requestAnimationFrame(render);
    } else {
      state.frame = 0;
      if (!state.active && activeCanvas.current) activeCanvas.current.style.opacity = '0';
    }
  }

  function move(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const photo = image.current;
    if (!photo?.complete || !photo.naturalWidth || !canvas.current || !fallback.current) return;
    if (!glass.current) {
      glass.current = createGlass(canvas.current, photo);
      activeCanvas.current = canvas.current;
      if (!glass.current) {
        glass.current = createCanvasGlass(fallback.current, photo);
        activeCanvas.current = fallback.current;
      }
    }
    const surface = activeCanvas.current;
    if (!glass.current || !surface) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const state = motion.current;
    state.nextX = (event.clientX - bounds.left) / bounds.width;
    state.nextY = 1 - (event.clientY - bounds.top) / bounds.height;
    if (!state.active) {
      state.x = state.nextX;
      state.y = state.nextY;
      glass.current.draw(state.x, state.y, state.strength);
      surface.style.opacity = '1';
    }
    state.active = true;
    if (!state.frame) state.frame = requestAnimationFrame(render);
  }

  return (
    <animated.span className="glass-image" style={offset ? { y: offset } : undefined} onPointerEnter={move} onPointerMove={move} onPointerLeave={() => {
      const state = motion.current;
      state.active = false;
      if (glass.current && !state.frame) state.frame = requestAnimationFrame(render);
    }}>
      <img ref={image} src={source} crossOrigin="anonymous" referrerPolicy="no-referrer" loading="lazy" alt={alt} />
      <canvas ref={canvas} aria-hidden="true" />
      <canvas ref={fallback} aria-hidden="true" />
    </animated.span>
  );
}
