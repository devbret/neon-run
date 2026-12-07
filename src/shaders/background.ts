export const BACKGROUND_FS = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform float u_time;
uniform float u_scroll;
uniform float u_aspect;
uniform float u_horizon;
uniform float u_beat;
uniform float u_hue;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
vec3 hueRotate(vec3 c, float a) {
  const vec3 k = vec3(0.5773503);
  float cs = cos(a);
  return c * cs + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - cs);
}

void main() {
  float h = u_horizon;
  vec2 uv = v_uv;
  float pulse = exp(-3.5 * fract(u_beat));
  vec3 col;

  if (uv.y >= h) {
    float sky = (uv.y - h) / (1.0 - h);
    col = mix(vec3(0.16, 0.03, 0.28), vec3(0.01, 0.0, 0.06), sky);

    vec2 sp = uv * vec2(u_aspect, 1.0) * 70.0;
    float sr = hash(floor(sp));
    float star = smoothstep(0.986, 1.0, sr);
    star *= 0.55 + 0.45 * sin(u_time * 2.5 + sr * 90.0);
    col += vec3(star) * smoothstep(0.0, 0.35, sky);

    vec2 p = vec2(uv.x * u_aspect, uv.y);
    vec2 sc = vec2(0.62 * u_aspect, h + 0.23);
    float d = length(p - sc);
    float sun = 1.0 - smoothstep(0.145, 0.152, d);
    float fr = fract(uv.y * 34.0 - u_time * 0.4);
    float bw = clamp((sc.y + 0.03 - uv.y) * 1.4, 0.0, 0.42);
    sun *= step(bw, abs(fr - 0.5));
    vec3 suncol = mix(vec3(1.0, 0.25, 0.55), vec3(1.0, 0.85, 0.35),
                      clamp((uv.y - sc.y) * 3.5 + 0.5, 0.0, 1.0));
    col = mix(col, suncol, sun);
    col += suncol * exp(-d * 7.0) * (0.35 + 0.15 * pulse);

    float m1 = h - 0.02 + 0.16 * fbm(vec2(uv.x * u_aspect * 1.6 + u_scroll * 0.012, 3.7));
    float m2 = h - 0.01 + 0.09 * fbm(vec2(uv.x * u_aspect * 2.6 + u_scroll * 0.03, 8.1));
    col = mix(col, vec3(0.07, 0.01, 0.15), step(uv.y, m1));
    col += vec3(0.65, 0.1, 0.7) * (1.0 - smoothstep(0.0, 0.006, abs(uv.y - m1))) * 0.7;
    col = mix(col, vec3(0.04, 0.0, 0.1), step(uv.y, m2));
    col += vec3(1.0, 0.2, 0.75) * (1.0 - smoothstep(0.0, 0.005, abs(uv.y - m2))) * 0.9;
  } else {
    float t = h - uv.y;
    float z = 0.1 / (t + 0.01);
    vec2 gp = vec2((uv.x - 0.5) * u_aspect * z * 6.0, z * 3.0 + u_scroll * 0.55);
    vec2 gv = fract(gp);
    vec2 dl = min(gv, 1.0 - gv);
    vec2 fw = fwidth(gp);
    vec2 ln = vec2(1.0) - smoothstep(fw, fw * 3.0 + 0.02, dl);
    float grid = max(ln.x, ln.y);
    float fade = smoothstep(0.0, 0.18, t);
    vec3 base = mix(vec3(0.10, 0.01, 0.16), vec3(0.03, 0.0, 0.07), fade);
    col = base + vec3(1.0, 0.18, 0.8) * grid * fade * (0.72 + 0.4 * pulse);
  }

  col += vec3(1.0, 0.35, 0.8) * exp(-abs(uv.y - h) * 60.0) * (0.5 + 0.2 * pulse);
  outColor = vec4(max(hueRotate(col, u_hue), 0.0), 1.0);
}
`;
