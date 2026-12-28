import{a,c,i,r,t,w as e}from"./model-canvas-CEpba1rD.js";import{at as o,n,st as s,t as l,ut as u}from"./index-CJTT67nv.js";var d=u(s(),1),f=o(),p=`
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,m=`
  uniform float uTime;
  uniform float uScale;
  uniform vec3 uTint;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 p = gl_FragCoord.xy / uScale;
    float drift = uTime * 0.05;
    float height = noise(p + vec2(drift, -drift * 0.6)) * 0.7
      + noise(p * 2.1 - vec2(drift * 0.8, drift)) * 0.3;

    float level = height * 14.0;
    float width = fwidth(level);
    float line = 1.0 - smoothstep(0.0, width * 1.4, abs(fract(level - 0.5) - 0.5));
    // Every fourth contour is stronger, as on a survey map.
    float major = step(mod(floor(level + 0.5), 4.0), 0.5);
    // A band of light travels up through the levels.
    float pulse = smoothstep(0.12, 0.0, abs(height - fract(uTime * 0.06) * 1.2 + 0.1));

    float alpha = line * (0.13 + major * 0.14 + pulse * 0.3);
    gl_FragColor = vec4(uTint, alpha);
    #include <colorspace_fragment>
  }
`,h=class extends e{target=new c;constructor(){super({vertexShader:p,fragmentShader:m,transparent:!0,depthTest:!1,uniforms:{uTime:{value:20},uScale:{value:300},uTint:{value:new c(`#35a7c4`)}}})}update(a,c,i,r,t){this.uniforms.uTime.value+=t?0:i,this.uniforms.uScale.value=r,this.uniforms.uTint.value.lerp(this.target.set(a).multiplyScalar(c===`day`?.35:1),t?1:1-Math.exp(-2*i))}};function g({tint:c,theme:r,still:t}){let[e]=d.useState(()=>new h);d.useEffect(()=>()=>e.dispose(),[e]);let o=a(a=>a.invalidate);return d.useEffect(()=>o(),[c,r,o]),i(({viewport:a},i)=>{e.update(c,r,Math.min(i,.05),320*a.dpr,t)}),f.jsx(`mesh`,{frustumCulled:!1,material:e,children:f.jsx(`planeGeometry`,{args:[2,2]})})}function _({tint:a,theme:c}){let i=d.useRef(null),e=l(i),o=n()??!1;return f.jsx(`div`,{ref:i,className:`size-full`,children:f.jsx(t,{children:f.jsx(r,{dpr:[1,1.5],frameloop:e?o?`demand`:`always`:`never`,children:f.jsx(g,{tint:a,theme:c,still:o})})})})}export{_ as default};