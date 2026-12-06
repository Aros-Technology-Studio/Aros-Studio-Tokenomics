// @ts-nocheck — body ported verbatim from the Kerrfield template (HorizonCore); typed exports below.
/* eslint-disable */
// HorizonCore: a real-time Schwarzschild black hole renderer for Modelhorizon.
// One light source (the accretion disk), geodesic ray bending, a lensed text plane
// behind the hole, infalling dust, physical bloom and AgX tone mapping. WebGL2, no libraries.
const DEFAULT_STATE_RAW={t:0,mass:1,camDist:26,camElev:.12,camAz:0,fovY:.62,shiftY:.1,shiftX:0,textOff:[0,0],textAlpha:1,textScale:.8,diskGain:1,diskOut:13,spin:1,particleGain:1,starGain:1,exposure:1,bloom:.9,grain:.05,vignette:.55,fade:1,tint:[.8,.82,1],warm:[1,.62,.38]};const VS_FULL=`#version 300 es
out vec2 vUv;
void main(){ vec2 p = vec2(float((gl_VertexID<<1)&2), float(gl_VertexID&2)); vUv = p; gl_Position = vec4(p*2.0-1.0,0.0,1.0); }`;const NOISE=`
float hash13(vec3 p){ p = fract(p*0.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vnoise(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash13(i),hash13(i+vec3(1,0,0)),f.x), mix(hash13(i+vec3(0,1,0)),hash13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash13(i+vec3(0,0,1)),hash13(i+vec3(1,0,1)),f.x), mix(hash13(i+vec3(0,1,1)),hash13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=0.5; } return s; }
`;const FS_SCENE=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform vec2 uRes; uniform float uT; uniform vec3 uCam; uniform mat3 uB; uniform float uTanF; uniform vec2 uShift;
uniform float uMass; uniform sampler2D uText; uniform vec4 uTextRect; uniform float uTextZ; uniform float uTextA;
uniform float uDisk; uniform float uOut; uniform float uSpin; uniform float uStars; uniform vec3 uTint; uniform vec3 uWarm; uniform int uSteps;
${NOISE}
vec3 ramp(float t){
  vec3 c0=vec3(0.05,0.018,0.012), c1=uWarm*vec3(0.55,0.42,0.36), c2=vec3(1.0,0.83,0.68), c3=vec3(1.0,0.975,0.95), c4=uTint;
  t=clamp(t,0.0,1.8);
  if(t<0.35) return mix(c0,c1,t/0.35);
  if(t<0.72) return mix(c1,c2,(t-0.35)/0.37);
  if(t<1.08) return mix(c2,c3,(t-0.72)/0.36);
  return mix(c3,c4*1.15,min((t-1.08)/0.6,1.0));
}
vec4 disk(vec3 q, float r, vec3 dir){
  float rin = 3.0;
  float phi = atan(q.z,q.x);
  float w = 1.6*pow(r,-1.5);
  float ph = phi - uT*w*uSpin;
  vec3 bq = vec3(r*2.2, cos(ph)*2.4, sin(ph)*2.4);
  vec3 wq = vec3(fbm(bq*0.7+vec3(3.1,0.0,1.7)), fbm(bq*0.7+vec3(8.3,2.8,0.4)), 0.0);
  float n = fbm(bq + wq*1.6);
  float n2 = vnoise(vec3(r*11.0, cos(ph)*9.0, sin(ph)*9.0) + wq*3.0);
  float tprof = pow(rin/r,0.75)*pow(max(1.0-sqrt(rin/r),0.0),0.25)*2.05;
  float edge = smoothstep(rin*0.97, rin*1.12, r)*(1.0-smoothstep(uOut*0.45, uOut, r));
  float ringl = 0.7+0.3*sin(r*17.0 + n*9.0 + wq.x*6.0);
  float dens = edge*clamp(0.04 + 2.4*pow(n,2.6)*(0.55+0.6*ringl) + 0.18*n2*ringl, 0.0, 1.3);
  vec3 vel = normalize(vec3(-q.z,0.0,q.x))*sqrt(0.5*max(uMass,0.02)/r);
  float b = length(vel); float gam = 1.0/sqrt(1.0-b*b);
  float g = 1.0/(gam*(1.0-dot(vel,-dir)));
  float grav = sqrt(max(1.0-uMass/r,0.05));
  float gg = g*grav;
  float temp = tprof*gg;
  vec3 c = ramp(temp)*pow(gg,3.2)*(0.2+2.3*tprof*tprof)*uDisk*1.35;
  float a = clamp(dens*0.9,0.0,1.0);
  return vec4(c*a, a);
}
vec3 stars(vec3 d){
  vec3 c = vec3(0.0);
  for(int l=0;l<2;l++){
    float sc = l==0 ? 90.0 : 210.0;
    vec3 g = d*sc; vec3 id = floor(g); vec3 f = fract(g)-0.5;
    float h = hash13(id+float(l)*17.0);
    if(h>0.93){
      vec3 off = vec3(hash13(id+3.1),hash13(id+7.7),hash13(id+1.3))-0.5;
      float s = smoothstep(0.11,0.0,length(f-off*0.55));
      float tw = 0.75+0.25*sin(uT*(1.0+h*3.0)+h*40.0);
      c += s*tw*mix(vec3(0.9,0.86,0.8),uTint,h)*(l==0?0.55:0.3)*(h-0.93)*14.0;
    }
  }
  return c;
}
void main(){
  vec2 ndc = vUv*2.0-1.0; ndc.x *= uRes.x/uRes.y;
  vec2 sh = uShift; sh.x *= uRes.x/uRes.y;
  vec3 rd = normalize(uB*vec3((ndc-sh)*uTanF,1.0));
  vec3 p = uCam; vec3 v = rd;
  vec3 hc = cross(p,v); float h2 = dot(hc,hc);
  vec3 col = vec3(0.0); float A = 0.0;
  bool textDone = false; bool cap = false;
  vec3 fwd = uB[2];
  float M = max(uMass, 0.0);
  float hr = max(M, 0.0005);
  float rmin = 1e5;
  for(int i=0;i<200;i++){
    if(i>=uSteps) break;
    float r = length(p);
    float dt = clamp((0.045+0.02*r)*r, 0.02, 1.8);
    vec3 acc = -1.5*M*h2*p/pow(r,5.0);
    vec3 vh = v + acc*(0.5*dt);
    vec3 pn = p + vh*dt;
    float rr = length(pn);
    v = vh - 1.5*M*h2*pn/pow(rr,5.0)*(0.5*dt);
    if(p.y*pn.y < 0.0){
      float f = p.y/(p.y-pn.y); vec3 q = mix(p,pn,f); float rq = length(q.xz);
      if(rq>2.7 && rq<uOut){ vec4 e = disk(q, rq, normalize(v)); col += (1.0-A)*e.rgb; A += (1.0-A)*e.a; }
    }
    if(!textDone){
      float d0 = dot(p,fwd), d1 = dot(pn,fwd);
      if(d0<uTextZ && d1>=uTextZ){
        float f = (uTextZ-d0)/(d1-d0); vec3 q = mix(p,pn,f);
        vec2 tp = vec2(dot(q,uB[0]), dot(q,uB[1]));
        vec2 tuv = (tp-uTextRect.xy)/(uTextRect.zw*2.0)+0.5;
        if(tuv.x>0.0 && tuv.y>0.0 && tuv.x<1.0 && tuv.y<1.0){
          float tx = textureLod(uText, vec2(tuv.x, 1.0-tuv.y), 0.6).a;
          col += (1.0-A)*vec3(0.92,0.89,0.84)*tx*uTextA*0.2;
          A += (1.0-A)*tx*uTextA*0.3;
        }
        textDone = true;
      }
    }
    float rxz = length(pn.xz);
    if(rxz>3.0 && rxz<uOut*0.8){
      float hh = pn.y/(0.06*rxz);
      float dens = exp(-hh*hh)*smoothstep(3.0,4.0,rxz)*(1.0-smoothstep(uOut*0.3,uOut*0.8,rxz));
      col += (1.0-A)*ramp(0.9*pow(3.0/rxz,0.6))*dens*dt*0.05*uDisk;
    }
    p = pn;
    float rn = length(p);
    rmin = min(rmin, rn);
    if(rn < hr || (rn < 1.45*M && dot(p,v) < 0.0)){ cap = true; break; }
    if(A>0.995) break;
    if(rn>95.0) break;
    if(textDone && rn>40.0 && dot(p,v)>0.0) break;
  }
  if(!cap){
    vec3 d = normalize(v); col += (1.0-A)*stars(d)*uStars;
  }
  {
    float bb = sqrt(h2);
    float db = bb - 2.598*M;
    float ring = db > 0.0 ? exp(-pow(db/0.045,2.0))*0.9 + exp(-db/0.35)*0.10 : exp(-pow(db/0.02,2.0))*0.5;
    col += (1.0-A*0.6)*vec3(1.0,0.965,0.93)*ring*uDisk*M*M;
  }
  o = vec4(col, 1.0);
}`;const VS_PART=`#version 300 es
precision highp float;
layout(location=0) in vec4 aS;
uniform mat4 uVP; uniform float uT; uniform float uMass; uniform float uAspect; uniform vec2 uHole; uniform float uShadow;
uniform float uCamDist; uniform float uTanF; uniform float uGain; uniform float uPx; uniform vec2 uShift;
out float vA; out float vHeat;
void main(){
  float life = fract(uT*(0.018+0.022*aS.w) + aS.x*7.13);
  float r0 = mix(7.0, 24.0, fract(aS.x*3.71));
  float r = mix(r0, 0.9, pow(life,2.1));
  float phi = aS.y*6.2831853 + 2.6*(sqrt(r0/r)-1.0) + uT*0.04;
  float y = (aS.z-0.5)*0.22*r*(0.3+0.7*(1.0-life));
  vec3 P = vec3(cos(phi)*r, y, sin(phi)*r);
  vec4 clip = uVP*vec4(P,1.0);
  vec2 ndc = clip.xy/clip.w;
  vec2 d = (ndc-uHole)*vec2(uAspect,1.0);
  float th = length(d);
  float dls = clip.w-uCamDist;
  float behind = step(0.0, dls);
  float thE = sqrt(max(2.0*uMass*max(dls,0.0)/(uCamDist*(uCamDist+max(dls,0.0))),0.0))/uTanF;
  float thI = behind>0.5 ? 0.5*(th+sqrt(th*th+4.0*thE*thE)) : th;
  vec2 nd = th>1e-5 ? d/th*thI : d;
  ndc = uHole + nd/vec2(uAspect,1.0);
  float occl = behind>0.5 ? smoothstep(uShadow*1.08, uShadow*1.8, thI) : 1.0;
  float fadeIn = smoothstep(0.0,0.12,life);
  float fadeOut = smoothstep(1.3,4.6,r);
  float heat = 1.0-smoothstep(3.0, r0, r);
  vA = fadeIn*fadeOut*occl*uGain*(0.18+1.1*heat)*(0.35+0.65*fract(aS.w*13.7));
  vHeat = heat;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = uPx*(0.9+1.1*heat)*(0.55+0.9*fract(aS.w*7.3));
}`;const FS_PART=`#version 300 es
precision highp float;
in float vA; in float vHeat; out vec4 o;
uniform vec3 uTint;
void main(){
  float d = length(gl_PointCoord-0.5);
  float a = smoothstep(0.5,0.0,d); a*=a;
  vec3 c = mix(vec3(0.62,0.6,0.58), mix(vec3(1.0,0.96,0.92),uTint,0.35), vHeat)*vA*a*1.6;
  o = vec4(c, 0.0);
}`;const FS_DOWN=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o; uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst;
vec3 s(vec2 off){ vec3 c = texture(uSrc, vUv+off*uTexel).rgb; return uFirst>0.5 ? min(c, vec3(24.0)) : c; }
void main(){
  vec3 a=s(vec2(-2,2)), b=s(vec2(0,2)), c=s(vec2(2,2)), d=s(vec2(-2,0)), e=s(vec2(0,0)), f=s(vec2(2,0));
  vec3 g=s(vec2(-2,-2)), h=s(vec2(0,-2)), i=s(vec2(2,-2)), j=s(vec2(-1,1)), k=s(vec2(1,1)), l=s(vec2(-1,-1)), m=s(vec2(1,-1));
  vec3 r = e*0.125 + (a+c+g+i)*0.03125 + (b+d+f+h)*0.0625 + (j+k+l+m)*0.125;
  o = vec4(r,1.0);
}`;const FS_UP=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o; uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uW;
void main(){
  vec2 t = uTexel;
  vec3 c = texture(uSrc,vUv+vec2(-t.x,t.y)).rgb + 2.0*texture(uSrc,vUv+vec2(0,t.y)).rgb + texture(uSrc,vUv+vec2(t.x,t.y)).rgb
    + 2.0*texture(uSrc,vUv+vec2(-t.x,0)).rgb + 4.0*texture(uSrc,vUv).rgb + 2.0*texture(uSrc,vUv+vec2(t.x,0)).rgb
    + texture(uSrc,vUv+vec2(-t.x,-t.y)).rgb + 2.0*texture(uSrc,vUv+vec2(0,-t.y)).rgb + texture(uSrc,vUv+vec2(t.x,-t.y)).rgb;
  o = vec4(c/16.0*uW, 1.0);
}`;const FS_COMP=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uScene; uniform sampler2D uBloom; uniform float uBloomAmt; uniform float uExp; uniform float uT;
uniform float uGrain; uniform float uVig; uniform vec2 uRes; uniform float uFade;
vec3 agxC(vec3 x){ vec3 x2=x*x; vec3 x4=x2*x2; return 15.5*x4*x2 - 40.14*x4*x + 31.96*x4 - 6.868*x2*x + 0.4298*x2 + 0.1191*x - 0.00232; }
vec3 agx(vec3 v){
  const mat3 m = mat3(0.842479062253094,0.0423282422610123,0.0423756549057051, 0.0784335999999992,0.878468636469772,0.0784336, 0.0792237451477643,0.0791661274605434,0.879142973793104);
  const float lo=-12.47393, hi=4.026069;
  v = m*v; v = clamp(log2(max(v,1e-10)),lo,hi); v=(v-lo)/(hi-lo); return agxC(v);
}
vec3 agxEotf(vec3 v){
  const mat3 im = mat3(1.19687900512017,-0.0528968517574562,-0.0529716355144438, -0.0980208811401368,1.15190312990417,-0.0980434501171241, -0.0990297440797205,-0.0989611768448433,1.15107367264116);
  v = im*v; return pow(max(v,0.0), vec3(2.2));
}
float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
void main(){
  vec2 uv = vUv;
  vec2 cc = uv-0.5;
  float ca = dot(cc,cc)*0.006;
  vec3 sc;
  sc.r = texture(uScene, uv - cc*ca).r;
  sc.g = texture(uScene, uv).g;
  sc.b = texture(uScene, uv + cc*ca).b;
  vec3 bl = texture(uBloom, uv).rgb;
  vec3 c = sc + bl*uBloomAmt;
  c *= uExp;
  c = agxEotf(agx(c));
  float vig = 1.0 - uVig*smoothstep(0.25, 1.1, length(cc*vec2(uRes.x/uRes.y,1.0)));
  c *= vig*uFade;
  c = pow(max(c,0.0), vec3(1.0/2.2));
  float n = h12(uv*uRes + fract(uT*7.13)*vec2(311.7,183.3)) - 0.5;
  float lum = dot(c, vec3(0.3,0.59,0.11));
  c += n*uGrain*(0.35+0.65*sqrt(lum));
  c += (h12(uv*uRes*1.37+13.0)-0.5)/255.0;
  o = vec4(c,1.0);
}`;function compile(gl,vs,fs){const mk=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s)||"shader");return s;};const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,vs));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||"link");const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const info=gl.getActiveUniform(p,i);u[info.name]=gl.getUniformLocation(p,info.name);}return{p,u};}function cameraBasis(s){const ce=Math.cos(s.camElev),se=Math.sin(s.camElev);const cam=[s.camDist*ce*Math.sin(s.camAz),s.camDist*se,-s.camDist*ce*Math.cos(s.camAz)];const L=Math.hypot(cam[0],cam[1],cam[2]);const fwd=[-cam[0]/L,-cam[1]/L,-cam[2]/L];// right = normalize(cross(worldUp, fwd)) so that +x on screen is right
let rx=1*fwd[2]-0*fwd[1],ry=0*fwd[0]-0*fwd[2],rz=0*fwd[1]-1*fwd[0];const rl=Math.hypot(rx,ry,rz)||1;rx/=rl;ry/=rl;rz/=rl;const ux=fwd[1]*rz-fwd[2]*ry,uy=fwd[2]*rx-fwd[0]*rz,uz=fwd[0]*ry-fwd[1]*rx;return{cam,right:[rx,ry,rz],up:[ux,uy,uz],fwd};}function lowPower(){if(typeof window==="undefined")return false;try{const coarse=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;const mem=navigator.deviceMemory;return coarse||mem&&mem<=4||(window.innerWidth||1440)<810;}catch(e){return false;}}function createHorizonRaw(canvas,opts={}){const low=opts.low??lowPower();const gl=canvas.getContext("webgl2",{antialias:false,alpha:false,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:"high-performance",preserveDrawingBuffer:!!opts.preserve});if(!gl)return null;const hasF=!!gl.getExtension("EXT_color_buffer_float")||!!gl.getExtension("EXT_color_buffer_half_float");const IF=hasF?gl.RGBA16F:gl.RGBA8;const TY=hasF?gl.HALF_FLOAT:gl.UNSIGNED_BYTE;let scene,part,down,up,comp;try{scene=compile(gl,VS_FULL,FS_SCENE);part=compile(gl,VS_PART,FS_PART);down=compile(gl,VS_FULL,FS_DOWN);up=compile(gl,VS_FULL,FS_UP);comp=compile(gl,VS_FULL,FS_COMP);}catch(e){console.warn("Horizon shader",e);return null;}const vao=gl.createVertexArray();// particles
const N=Math.round((opts.particles??5200)*(low?.45:1));const seeds=new Float32Array(N*4);let sd=1234567;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<N*4;i++)seeds[i]=rnd();const pvao=gl.createVertexArray();gl.bindVertexArray(pvao);const pbuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pbuf);gl.bufferData(gl.ARRAY_BUFFER,seeds,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.bindVertexArray(null);const textTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,textTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));let textAspect=4;const mkRT=(w,h)=>{const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,IF,w,h,0,gl.RGBA,TY,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);return{fb,tex,w,h};};const freeRT=r=>{gl.deleteFramebuffer(r.fb);gl.deleteTexture(r.tex);};let sceneRT=null;let mips=[];let W=1,H=1;const resize=(cssW,cssH,dpr)=>{const d=Math.min(dpr||1,2);W=Math.max(2,Math.round(cssW*d));H=Math.max(2,Math.round(cssH*d));canvas.width=W;canvas.height=H;// scene resolution follows CSS pixels (not DPR): ~0.9 css px, capped for big screens
const sc=(opts.scale??(low?.62:.9))*Math.min(1,1700/Math.max(1,cssW));const sw=Math.max(2,Math.round(cssW*sc)),sh=Math.max(2,Math.round(cssH*sc));if(sceneRT)freeRT(sceneRT);mips.forEach(freeRT);sceneRT=mkRT(sw,sh);mips=[];let mw=sw>>1,mh=sh>>1;for(let i=0;i<7&&mw>4&&mh>4;i++){mips.push(mkRT(mw,mh));mw>>=1;mh>>=1;}};const setText=c=>{gl.bindTexture(gl.TEXTURE_2D,textTex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);textAspect=c.width/c.height;};const TEXT_Z=16;const viewProj=s=>{const b=cameraBasis(s);const aspect=W/H;const tf=Math.tan(s.fovY/2);// view matrix rows: right, up, fwd ; clip.w = view depth
const r=b.right,u=b.up,f=b.fwd,c=b.cam;const tx=-(r[0]*c[0]+r[1]*c[1]+r[2]*c[2]);const ty=-(u[0]*c[0]+u[1]*c[1]+u[2]*c[2]);const tz=-(f[0]*c[0]+f[1]*c[1]+f[2]*c[2]);const sx=1/(tf*aspect),sy=1/tf;const shx=s.shiftX,shy=s.shiftY;// column-major mat4: clip.x = sx*vx + shx*vz ; clip.y = sy*vy + shy*vz ; clip.w = vz
const m=new Float32Array([sx*r[0]+shx*f[0],sy*u[0]+shy*f[0],0,f[0],sx*r[1]+shx*f[1],sy*u[1]+shy*f[1],0,f[1],sx*r[2]+shx*f[2],sy*u[2]+shy*f[2],0,f[2],sx*tx+shx*tz,sy*ty+shy*tz,0,tz]);return{m,b,aspect,tf};};const project=(s,p)=>{const{m}=viewProj(s);const x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12];const y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13];const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[x/w*.5+.5,1-(y/w*.5+.5)];};const quad=()=>gl.drawArrays(gl.TRIANGLES,0,3);const render=s=>{if(!sceneRT)return;const{m,b,aspect,tf}=viewProj(s);gl.bindVertexArray(vao);gl.disable(gl.BLEND);// scene
gl.bindFramebuffer(gl.FRAMEBUFFER,sceneRT.fb);gl.viewport(0,0,sceneRT.w,sceneRT.h);gl.useProgram(scene.p);const U=scene.u;gl.uniform2f(U.uRes,sceneRT.w,sceneRT.h);gl.uniform1f(U.uT,s.t);gl.uniform3f(U.uCam,b.cam[0],b.cam[1],b.cam[2]);gl.uniformMatrix3fv(U.uB,false,new Float32Array([...b.right,...b.up,...b.fwd]));gl.uniform1f(U.uTanF,tf);gl.uniform2f(U.uShift,s.shiftX,s.shiftY);gl.uniform1f(U.uMass,s.mass);const depth=s.camDist+TEXT_Z;const halfW=s.textScale*depth*tf*Math.max(aspect,1)*(aspect<1?aspect*1.25:1);const halfH=halfW/textAspect;// centre the text on the hole's line of sight, offset by shift so it centres on screen hole
gl.uniform4f(U.uTextRect,s.textOff[0],s.textOff[1],halfW,halfH);gl.uniform1f(U.uTextZ,TEXT_Z);gl.uniform1f(U.uTextA,s.textAlpha);gl.uniform1f(U.uDisk,s.diskGain);gl.uniform1f(U.uOut,s.diskOut);gl.uniform1f(U.uSpin,s.spin);gl.uniform1f(U.uStars,s.starGain);gl.uniform1i(U.uSteps,low?120:200);gl.uniform3f(U.uTint,s.tint[0],s.tint[1],s.tint[2]);gl.uniform3f(U.uWarm,s.warm[0],s.warm[1],s.warm[2]);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,textTex);gl.uniform1i(U.uText,0);quad();// particles (additive)
if(s.particleGain>.001){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(part.p);const P=part.u;gl.uniformMatrix4fv(P.uVP,false,m);gl.uniform1f(P.uT,s.t);gl.uniform1f(P.uMass,s.mass);gl.uniform1f(P.uAspect,aspect);gl.uniform2f(P.uHole,s.shiftX,s.shiftY);gl.uniform1f(P.uShadow,2.598*s.mass/s.camDist/tf);gl.uniform1f(P.uCamDist,s.camDist);gl.uniform1f(P.uTanF,tf);gl.uniform1f(P.uGain,s.particleGain);gl.uniform1f(P.uPx,Math.max(1.5,sceneRT.h/520));gl.uniform3f(P.uTint,s.tint[0],s.tint[1],s.tint[2]);gl.bindVertexArray(pvao);gl.drawArrays(gl.POINTS,0,N);gl.bindVertexArray(vao);gl.disable(gl.BLEND);}// bloom down
gl.useProgram(down.p);let src=sceneRT;for(let i=0;i<mips.length;i++){const d=mips[i];gl.bindFramebuffer(gl.FRAMEBUFFER,d.fb);gl.viewport(0,0,d.w,d.h);gl.bindTexture(gl.TEXTURE_2D,src.tex);gl.uniform1i(down.u.uSrc,0);gl.uniform2f(down.u.uTexel,1/src.w,1/src.h);gl.uniform1f(down.u.uFirst,i===0?1:0);quad();src=d;}// bloom up (additive into the next larger mip)
gl.useProgram(up.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=mips.length-1;i>0;i--){const s0=mips[i],d=mips[i-1];gl.bindFramebuffer(gl.FRAMEBUFFER,d.fb);gl.viewport(0,0,d.w,d.h);gl.bindTexture(gl.TEXTURE_2D,s0.tex);gl.uniform1i(up.u.uSrc,0);gl.uniform2f(up.u.uTexel,1/s0.w,1/s0.h);gl.uniform1f(up.u.uW,.85);quad();}gl.disable(gl.BLEND);// composite
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(comp.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sceneRT.tex);gl.uniform1i(comp.u.uScene,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mips.length?mips[0].tex:sceneRT.tex);gl.uniform1i(comp.u.uBloom,1);gl.activeTexture(gl.TEXTURE0);gl.uniform1f(comp.u.uBloomAmt,s.bloom*.16);gl.uniform1f(comp.u.uExp,s.exposure);gl.uniform1f(comp.u.uT,s.t);gl.uniform1f(comp.u.uGrain,s.grain);gl.uniform1f(comp.u.uVig,s.vignette);gl.uniform2f(comp.u.uRes,W,H);gl.uniform1f(comp.u.uFade,s.fade);quad();};const dispose=()=>{if(sceneRT)freeRT(sceneRT);mips.forEach(freeRT);gl.deleteTexture(textTex);gl.deleteBuffer(pbuf);[scene,part,down,up,comp].forEach(x=>gl.deleteProgram(x.p));const lose=gl.getExtension("WEBGL_lose_context");if(lose)lose.loseContext();};return{render,resize,setText,project,dispose,gl};}// Draw a text sheet for the lensed plane (white on transparent, red channel read by the shader).
function drawTextSheetRaw(lines,family,weight,tracking=-.035){const c=document.createElement("canvas");c.width=2400;c.height=2400/3.2;const x=c.getContext("2d");x.clearRect(0,0,c.width,c.height);x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";const n=Math.max(1,lines.length);let size=c.height/n*.78;x.font=`${weight} ${size}px ${family}`;// fit to width
const widest=Math.max(...lines.map(l=>x.measureText(l).width+Math.abs(tracking)*size*l.length));if(widest>c.width*.96)size*=c.width*.96/widest;x.font=`${weight} ${size}px ${family}`;try{x.letterSpacing=`${tracking*size}px`;}catch(e){}const draw=()=>lines.forEach((l,i)=>x.fillText(l,c.width/2,c.height/n*(i+.5)+size*.04));// faint luminous halo, then the crisp letters
x.save();x.globalAlpha=.35;x.shadowColor="rgba(255,255,255,1)";x.shadowBlur=size*.12;draw();x.restore();draw();return c;}


export interface HorizonState {
  t: number; mass: number; camDist: number; camElev: number; camAz: number; fovY: number;
  shiftY: number; shiftX: number; textOff: [number, number]; textAlpha: number; textScale: number;
  diskGain: number; diskOut: number; spin: number; particleGain: number; starGain: number;
  exposure: number; bloom: number; grain: number; vignette: number; fade: number;
  tint: [number, number, number]; warm: [number, number, number];
}
export interface HorizonRenderer {
  render: (s: HorizonState) => void;
  resize: (cssW: number, cssH: number, dpr: number) => void;
  setText: (c: HTMLCanvasElement) => void;
  project: (s: HorizonState, p: [number, number, number]) => [number, number];
  dispose: () => void;
  gl: WebGL2RenderingContext;
}
export const DEFAULT_STATE: HorizonState = DEFAULT_STATE_RAW;
export const createHorizon: (
  canvas: HTMLCanvasElement,
  opts?: { scale?: number; particles?: number; preserve?: boolean; low?: boolean },
) => HorizonRenderer | null = createHorizonRaw;
export { lowPower };
export const drawTextSheet: (lines: string[], family: string, weight: number, tracking?: number) => HTMLCanvasElement = drawTextSheetRaw;
