export const simVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const simFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uPosition;
  uniform sampler2D uTargetA;
  uniform sampler2D uTargetB;
  uniform float uMorph;
  uniform float uTime;
  uniform float uBurst;
  uniform vec2 uMouse;
  uniform float uDelta;

  varying vec2 vUv;

  // Compact 3D simplex-style curl noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 curlNoise(vec3 p) {
    float e = 0.1;
    float n1 = snoise(p + vec3(0.0, e, 0.0));
    float n2 = snoise(p - vec3(0.0, e, 0.0));
    float n3 = snoise(p + vec3(0.0, 0.0, e));
    float n4 = snoise(p - vec3(0.0, 0.0, e));
    float n5 = snoise(p + vec3(e, 0.0, 0.0));
    float n6 = snoise(p - vec3(e, 0.0, 0.0));
    float x = (n1 - n2) - (n3 - n4);
    float y = (n3 - n4) - (n5 - n6);
    float z = (n5 - n6) - (n1 - n2);
    return normalize(vec3(x, y, z) + 0.0001);
  }

  void main() {
    vec4 current = texture2D(uPosition, vUv);
    vec4 targetA = texture2D(uTargetA, vUv);
    vec4 targetB = texture2D(uTargetB, vUv);

    vec3 targetPos = mix(targetA.xyz, targetB.xyz, uMorph);
    float energy = mix(targetA.w, targetB.w, uMorph);

    vec3 curl = curlNoise(current.xyz * 0.45 + uTime * 0.18);
    float swirlAmp = 0.14 + uBurst * 1.45;

    // Cursor bends the field smoothly
    vec3 cursorWorld = vec3(uMouse.x * 3.8, uMouse.y * 2.4, current.z);
    vec3 toCursor = current.xyz - cursorWorld;
    float dist = length(toCursor);
    vec3 bend = dist < 2.6 ? normalize(toCursor + 0.001) * (1.0 - dist / 2.6) * 0.9 : vec3(0.0);

    vec3 desired = targetPos + curl * swirlAmp + bend;
    float lerpSpeed = clamp(uDelta * 4.2, 0.02, 0.22);
    vec3 nextPos = mix(current.xyz, desired, lerpSpeed);

    gl_FragColor = vec4(nextPos, energy);
  }
`;

export const renderVertexShader = /* glsl */ `
  uniform sampler2D uPosition;
  uniform float uPixelRatio;
  uniform float uPointSize;

  varying float vEnergy;
  varying float vDepth;

  void main() {
    vec4 posData = texture2D(uPosition, position.xy);
    vec4 mvPosition = modelViewMatrix * vec4(posData.xyz, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vEnergy = posData.w;
    vDepth = clamp(-mvPosition.z / 24.0, 0.0, 1.0);

    float size = uPointSize * uPixelRatio * (0.85 + (posData.w - 1.0) * 1.4);
    gl_PointSize = clamp(size * (8.0 / max(-mvPosition.z, 1.2)), 1.5, 16.0);
  }
`;

export const renderFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uIsLight;

  varying float vEnergy;
  varying float vDepth;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, d);

    vec3 darkBlue = vec3(0.145, 0.388, 0.922);  // #2563EB electric blue
    vec3 darkCyan = vec3(0.0, 0.898, 1.0);      // #00E5FF cyan
    vec3 darkViolet = vec3(0.545, 0.361, 0.965); // #8B5CF6 hint of violet

    vec3 lightCobalt = vec3(0.008, 0.518, 0.78); // #0284C7
    vec3 lightIndigo = vec3(0.263, 0.220, 0.792); // #4338CA

    vec3 baseCol = mix(darkBlue, darkCyan, clamp(vDepth * 0.8 + (vEnergy - 1.0), 0.0, 1.0));
    baseCol = mix(baseCol, darkViolet, smoothstep(0.5, 1.0, vDepth) * 0.35);

    vec3 lightCol = mix(lightCobalt, lightIndigo, smoothstep(0.3, 1.0, vDepth) * 0.55);
    vec3 col = mix(baseCol, lightCol, uIsLight);

    // Selective bloom: HDR values > 1.05 on energized core nodes
    float hdr = mix(1.0 + max(vEnergy - 1.0, 0.0) * 1.45, 1.0, uIsLight);

    gl_FragColor = vec4(col * hdr, alpha * mix(0.88, 0.65, uIsLight));
  }
`;
