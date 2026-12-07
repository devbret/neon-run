export const COMPOSITE_FS = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform vec2 u_res;
uniform float u_time;
uniform float u_flash;
uniform vec4 u_ripple[3];

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

void main() {
  float asp = u_res.x / u_res.y;

  vec2 cuv = v_uv - 0.5;
  float r2 = dot(cuv, cuv);
  vec2 suv = 0.5 + cuv * (1.0 + 0.07 * r2) / 1.035;

  for (int i = 0; i < 3; i++) {
    vec4 rp = u_ripple[i];
    float age = u_time - rp.z;
    if (rp.w > 0.0 && age > 0.0 && age < 1.1) {
      vec2 d = suv - rp.xy;
      d.x *= asp;
      float dist = length(d) + 1e-4;
      float band = exp(-pow((dist - age * 1.1) * 11.0, 2.0));
      suv -= (d / dist) * band * rp.w * (1.0 - age / 1.1) * 0.03;
    }
  }

  vec2 off = cuv * 0.004;
  vec3 col;
  col.r = texture(u_scene, suv + off).r;
  col.g = texture(u_scene, suv).g;
  col.b = texture(u_scene, suv - off).b;

  col += texture(u_bloom, suv).rgb * 1.25;

  col *= 0.93 + 0.07 * sin(suv.y * u_res.y * 3.14159);
  col *= mix(1.0, 0.55, smoothstep(0.45, 0.95, length(cuv) * 1.3));
  col += (hash(v_uv * 913.7 + fract(u_time) * 137.0) - 0.5) * 0.035;
  col = mix(col, vec3(1.0, 0.45, 0.65), u_flash);

  outColor = vec4(col, 1.0);
}
`;
