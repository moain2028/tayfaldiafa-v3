// Stacked-alpha video compositor.
// The MP4 holds premultiplied colour in the top half and the alpha mask in the bottom half.
// WebGL samples both halves and outputs a transparent frame — works on iOS Safari, Android, desktop.
// The poster <img> stays visible until the first frame is drawn (LCP-safe), and remains if WebGL fails.

const VS = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FS = `precision mediump float;uniform sampler2D t;varying vec2 v;
void main(){vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,.5+v.y*.5)).r;gl_FragColor=vec4(c,a);}`;

function mount(root: HTMLElement) {
  const video = root.querySelector('video')!;
  const canvas = root.querySelector('canvas')!;
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.clearColor(0, 0, 0, 0);

  let shown = false;
  const draw = () => {
    if (video.readyState >= 2) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!shown) { shown = true; root.dataset.ready = 'true'; }
    }
  };
  const vfc = (video as any).requestVideoFrameCallback?.bind(video);
  const loop = () => { draw(); vfc ? vfc(loop) : requestAnimationFrame(loop); };

  const start = () => {
    video.src = video.dataset.src!;
    video.play().then(() => loop()).catch(() => {});
  };
  // pause when off-screen (battery + CPU)
  new IntersectionObserver(([e]) => {
    if (!video.src) { if (e.isIntersecting) start(); return; }
    e.isIntersecting ? video.play().catch(() => {}) : video.pause();
  }).observe(root);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const go = () => document.querySelectorAll<HTMLElement>('[data-alpha-video]').forEach(mount);
  'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 900 }) : setTimeout(go, 300);
}
