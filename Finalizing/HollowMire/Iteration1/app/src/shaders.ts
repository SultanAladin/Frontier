export const common = `
uniform float clock,tide,season,haze,beams,leaves,windStrength,actorRadius;
uniform vec2 windDir,fieldOrigin;
uniform vec3 sun,actorPos,actorVel;
uniform mat4 lightVP;
uniform sampler2D shade,grain,ripples;
float noise(vec2 p){return texture2D(grain,p/256.).r;}
float wave(vec2 p){
  vec2 st=(p-fieldOrigin)/48.;
  float mask=1.-smoothstep(.43,.495,max(abs(st.x-.5),abs(st.y-.5)));
  float ripple=(texture2D(ripples,st).r-.502)*.22*mask;
  return ripple
    +.015*sin(dot(p,vec2(1.8,.87))+clock*1.85)
    +.009*sin(dot(p,vec2(-2.4,3.1))+clock*1.36)
    +.006*sin(dot(p,vec2(.8,7.2))-clock*2.25)
    +.019*(noise(p*2.1+clock*.48)-.5);
}
float shadow(vec3 s){
  if(max(abs(s.x-.5),abs(s.y-.5))>.495)return .58;
  return step(s.z-.00028,texture2D(shade,s.xy).r);
}
`;

export const vertex =
  common +
  `
varying vec3 P,N,tint;
varying vec2 U;
varying float vPush;
void main(){
  vec4 p=vec4(position,1.);
  N=normal;
  tint=vec3(1.);
  U=uv;
  vPush=0.;
  vec3 instOrigin=vec3(0.);
#ifdef USE_INSTANCING
  instOrigin=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
  p=instanceMatrix*p;
  N=mat3(instanceMatrix)*normal;
#endif
#ifdef USE_INSTANCING_COLOR
  tint=instanceColor;
#endif
  P=(modelMatrix*p).xyz;
  N=normalize(mat3(modelMatrix)*N);

#if KIND==3
  P.y=tide+wave(P.xz);
#elif KIND==2
  // Interactive wind + real player/car proximity bend anchored strictly at base (uv.y = 0)
  float flex=pow(clamp(uv.y,0.,1.),1.55);
  #ifdef CROWN
    flex*=.32;
  #endif
  float gustPhase=dot(instOrigin.xz,windDir)*.24-clock*(1.45+windStrength*.75);
  float gust=0.5+0.5*sin(gustPhase)+0.28*sin(gustPhase*2.31+instOrigin.x*.17);
  float flutter=sin(clock*3.6+P.x*1.7+P.z*1.9)*.028*windStrength;
  vec2 wDisp=windDir*(0.065+0.11*gust)*windStrength*flex + vec2(-windDir.y,windDir.x)*flutter*flex;

  // Player / Off-road Car real proximity physics
  vec2 toP=P.xz-actorPos.xz;
  float distXZ=length(toP);
  float distY=abs(P.y-actorPos.y);
  float prox=1.-smoothstep(actorRadius*.28,actorRadius,distXZ);
  prox*=1.-smoothstep(1.2,3.4,distY);
  #ifndef CROWN
  if(prox>0.001){
    vec2 pushDir=normalize(toP+vec2(0.0001));
    float spd=clamp(length(actorVel.xz)*0.12,0.,1.2);
    // Blend ambient wind into crisp physical push + velocity bow parting
    vec2 contact=pushDir*(0.65+0.55*spd)+actorVel.xz*0.035;
    P.xz+=mix(wDisp,contact*prox*1.15,clamp(prox*1.1,0.,1.))*flex;
    P.y-=prox*0.42*flex;
    vPush=prox;
  } else {
    P.xz+=wDisp;
  }
  #else
    P.xz+=wDisp;
  #endif
#elif KIND==8
  // Hanging vines & Spanish moss curtains: pendulum anchored at TOP (uv.y = 1)
  float hang=pow(clamp(1.-uv.y,0.,1.),1.35);
  float gustPhase=dot(instOrigin.xz,windDir)*.22-clock*(1.25+windStrength*.6);
  float gust=0.55+0.45*sin(gustPhase)+0.25*cos(gustPhase*1.9+P.y*.8);
  vec2 sway=windDir*(0.14+0.26*gust)*windStrength*hang;
  sway+=vec2(-windDir.y,windDir.x)*sin(clock*1.9+instOrigin.x*.7+uv.y*3.1)*0.09*windStrength*hang;

  // Physical parting when player/car drives right through hanging vines
  vec2 toP=P.xz-actorPos.xz;
  float distXZ=length(toP);
  float distY=abs(P.y-actorPos.y);
  float prox=(1.-smoothstep(actorRadius*.3,actorRadius*1.15,distXZ))*(1.-smoothstep(1.2,4.2,distY));
  if(prox>0.001){
    vec2 pushDir=normalize(toP+vec2(0.0001));
    vec2 whip=pushDir*(0.9+clamp(length(actorVel.xz)*0.16,0.,1.1))+actorVel.xz*0.05;
    P.xz+=mix(sway,whip*prox*1.3,clamp(prox*1.2,0.,1.))*hang;
    vPush=prox;
  } else {
    P.xz+=sway;
  }
#elif KIND==6 || KIND==7
  // Floating lily pads & duckweed/algae mats: bob on waves + drift/part in wakes
  float w=wave(P.xz);
  P.y+=tide+w;
  vec2 toP=P.xz-actorPos.xz;
  float distXZ=length(toP);
  float wake=(1.-smoothstep(actorRadius*.25,actorRadius*1.45,distXZ))*(1.-smoothstep(0.8,3.6,abs(tide-actorPos.y)));
  if(wake>0.001){
    vec2 pushDir=normalize(toP+vec2(0.0001));
    P.xz+=pushDir*wake*(0.55+clamp(length(actorVel.xz)*0.1,0.,0.9));
    P.y+=sin(distXZ*4.5-clock*7.)*0.03*wake;
    vPush=wake;
  }
  #if KIND==7
    // Very slow natural bayou algae surface drift
    P.xz+=windDir*sin(clock*0.22+instOrigin.x*.15)*0.08;
    P.y+=0.012;
  #endif
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;

export const fragment =
  common +
  `
varying vec3 P,N,tint;
varying vec2 U;
varying float vPush;
uniform sampler2D art,bark,barkN,mud,mudN,floorMap,floorN,mirror,bed;
uniform mat4 mirrorVP;
uniform bool depthPass,reflectPass;

vec3 triplanar(sampler2D tex,vec3 q,vec3 w){
  return texture2D(tex,q.zy).rgb*w.x+texture2D(tex,q.xz).rgb*w.y+texture2D(tex,q.xy).rgb*w.z;
}

void main(){
#if KIND==2 || KIND==4 || KIND==6 || KIND==7 || KIND==8
  vec4 pic=texture2D(art,U);
  #if KIND==7
    if(pic.a<.28)discard;
  #else
    if(pic.a<.34)discard;
  #endif
#endif
  if(depthPass){gl_FragColor=vec4(1.);return;}
  if(reflectPass&&P.y<tide-.025)discard;

  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  float dist=length(cameraPosition-P);
  vec3 s=(lightVP*vec4(P,1.)).xyz*.5+.5;
  s.z-=.00038*(1.-abs(dot(n,sun)));
  float lit=0.;
  for(int i=0;i<4;i++)lit+=.25*shadow(s+vec3(float(i%2)-.5,float(i/2)-.5,0.)*.00056);

  float ao=1.,spec=0.;
  vec3 base=vec3(1.);

#if KIND==0
  vec2 uv=P.xz*.34;
  float d=U.x;
  float edge=smoothstep(2.45,3.95,d+.49*U.y+.47*(noise(P.xz*4.)-.5));
  vec3 sand=texture2D(mud,uv).rgb*(.72+texture2D(mud,uv*.26).rgb)*vec3(1.52,1.34,1.1);
  vec3 floorCol=texture2D(floorMap,uv*.8).rgb*vec3(.65,.78,.44);
  float rut=1.-smoothstep(.08,.48,abs(d-1.04));
  float wet=1.-smoothstep(-.04,.38,P.y-tide-.08*rut+.1*(noise(P.xz*3.)-.5));
  base=mix(sand,floorCol,edge)*(1.-.42*wet-.22*rut);
  vec3 bump=mix(texture2D(mudN,uv).xyz,texture2D(floorN,uv*.8).xyz,edge)*2.-1.;
  n=normalize(n+vec3(bump.x,0.,-bump.y)*(.95-.52*wet));
  spec=wet*(.38+.62*wet)*(1.-edge*.55);
  ao=1.-.38*edge;
#elif KIND==1 || KIND==5
  vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
  vec3 q=P*vec3(.44,.2,.44);
  #if KIND==5
    q=P*.5;
  #endif
  vec3 tex=triplanar(bark,q,w);
  vec3 bump=triplanar(barkN,q,w)*2.-1.;
  float moss=smoothstep(.38,.82,noise(P.xz*2.+P.y*.48)*.58+.34*n.y+.31*noise(P.xy*8.5)+.28*exp(-max(P.y-tide,0.)*.55));
  base=tex*mix(vec3(.9,.91,.82),vec3(.42,.82,.19),moss);
  #if KIND==5
    base=triplanar(floorMap,q,w)*mix(vec3(.56,.64,.65),vec3(.42,.76,.22),moss);
  #endif
  n=normalize(n+vec3(bump.x*w.z,bump.y,bump.x*w.x)*.9);
  ao=.54+.46*smoothstep(tide,tide+1.9,P.y);
  spec=.22*(1.-smoothstep(tide,tide+.65,P.y));
#elif KIND==2 || KIND==6 || KIND==8
  base=pic.rgb*tint;
  #ifdef CROWN
    if(season>1.5&&season<2.5)base=base.g*vec3(1.52,.69,.18);
    else if(season<.5)base*=vec3(1.24,1.3,1.06);
  #endif
  #if KIND==8
    // Hanging vines & moss catch misty ambient light naturally
    ao=.52+.48*(1.-U.y);
    n=normalize(vec3(n.x*.35,.65,n.z*.35));
  #else
    n=normalize(vec3(n.x*.28,.72,n.z*.28));
    ao=.42+.58*smoothstep(0.,.92,U.y);
  #endif
#elif KIND==7
  // Floating algae & duckweed mat: vibrant mossy duckweed green with wet sun specular
  base=pic.rgb*tint*vec3(.96,1.08,.76);
  n=normalize(vec3(0.,1.,0.)+vec3(noise(P.xz*9.)-.5,0.,noise(P.xz*9.+7.)-.5)*.22);
  ao=.82;
  spec=.48;
#elif KIND==4
  base=pic.rgb;
  ao=1.45;
#endif

#if KIND==2 || KIND==6 || KIND==7 || KIND==8
  if(season>2.5)base=mix(base,vec3(1.08,.81,.44)*max(base.g,0.08),.84);
  else if(season>1.5)base=mix(base,vec3(1.,.78,.34)*max(base.g,0.08),.28);
#endif

  vec3 halfV=normalize(v+sun);
  float diffuse=max(0.,dot(n,sun));
  vec3 ambient=vec3(.34,.48,.49)*(.8+.34*n.y);
  vec3 col=base*(ambient*ao+vec3(1.48,1.21,.72)*lit*(.14+.86*diffuse));

  // Subsurface sunlit translucency for leaves, ferns, vines & duckweed
#if KIND==2 || KIND==7 || KIND==8
  float sss=pow(clamp(dot(-v,sun),0.,1.),3.5)*lit;
  col+=base*vec3(1.15,.96,.38)*sss*(0.42+0.25*vPush);
#endif

#if KIND==4
  col+=base*vec3(.55,.32,.09);
#endif

  col+=spec*(vec3(.6,.72,.66)*pow(1.-max(0.,dot(n,v)),4.)*(.16+.74*lit)+vec3(1.,.86,.6)*lit*pow(max(dot(n,halfV),0.),52.)*.95);

#if KIND==3
  // Realistic bayou swamp water: Beer-Lambert tannin/peat absorption + flow + reflections
  vec2 p=P.xz;
  float e=.038;
  float h=wave(p);
  vec2 dh=(vec2(wave(p+vec2(e,0.)),wave(p+vec2(0.,e)))-h)/e;
  // Dual-layer flowing water micro-normals drifting gently downstream (+X)
  vec2 flow1=vec2(clock*.038,clock*.012);
  vec2 flow2=vec2(-clock*.021,clock*.029);
  dh+=.042*(texture2D(mudN,p*.27+flow1).rg+texture2D(mudN,p*.69+flow2).rg-1.);
  n=normalize(vec3(-dh.x,1.,-dh.y));

  float deep=max(0.,P.y-(texture2D(bed,(p+vec2(72.,170.))/240.).r*4.-2.));
  vec4 mp=mirrorVP*vec4(P.x,tide,P.z,1.);
  vec2 ruv=mp.xy/mp.w*.5+.5;
  vec3 reflection=texture2D(mirror,clamp(ruv+dh*vec2(.13,.32)*smoothstep(0.,.18,deep),.002,.998)).rgb;

  // Beer-Lambert tannin/peat exponential absorption: tea-amber shallows -> deep emerald-black abyss
  vec3 absorb=exp(-deep*vec3(4.1,2.3,3.2));
  vec3 bedTex=texture2D(mud,p*.36+dh*.035).rgb*vec3(.62,.52,.29);
  vec3 deepWater=vec3(.018,.062,.048)+vec3(.03,.055,.022)*lit;
  vec3 waterBody=mix(deepWater,bedTex*(.58+lit*.85),absorb);

  // Subtle shoreline organic scum / pollen ring where water meets mud & roots
  float edgeFoam=(1.-smoothstep(.0,.12,deep))*smoothstep(.35,.72,noise(p*5.5+clock*.05));
  waterBody=mix(waterBody,vec3(.29,.37,.16),edgeFoam*.45);

  // Thin emerald algae film tint in calm deeper pockets
  float scum=smoothstep(.64,.88,noise(p*.38+vec2(clock*.012,0.)))*smoothstep(.08,.35,deep);
  waterBody=mix(waterBody,vec3(.16,.28,.10),scum*.34);

  // Grazing Fresnel reflection + subsurface sun scatter through murky jade crests
  float ndv=clamp(dot(n,v),0.,1.);
  float fres=.065+.92*pow(1.-ndv,3.4);
  float sssWater=pow(clamp(dot(-v,sun),0.,1.),4.)*(.25+.75*lit)*clamp(h*8.+0.5,0.,1.);
  col=mix(waterBody,reflection,fres)
    +vec3(.18,.34,.14)*sssWater*.45
    +vec3(1.,.91,.65)*pow(max(dot(n,halfV),0.),210.)*lit*2.35;
#endif

  if(reflectPass)col=mix(col,vec3(.54,.68,.62),1.-exp(-dist*.024));
  gl_FragColor=vec4(col,1.);
}`;

export const postVertex = `varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`;

export const post =
  common +
  `
varying vec2 uv0;
uniform mat4 inverseVP;
uniform vec3 eye;
uniform sampler2D image,zbuf;
void main(){
  vec2 uv=uv0;
  float z=texture2D(zbuf,uv).x;
  vec4 pt=inverseVP*vec4(uv*2.-1.,z*2.-1.,1.);
  vec3 delta=pt.xyz/pt.w-eye;
  float farD=min(108.,length(delta));
  vec3 dir=normalize(delta);
  vec3 col=texture2D(image,uv).rgb;
  float cosA=max(0.,dot(dir,sun));
  float glow=pow(cosA,11.);
  if(z>=.999999){
    col=mix(vec3(.84,.88,.74),vec3(.21,.45,.54),smoothstep(.08,.95,dir.y))+vec3(1.,.73,.32)*pow(cosA,46.);
  }
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float dt=farD/32.;
  vec3 dp=dir*dt,p=eye+dp*jitter;
  vec3 uvw=(lightVP*vec4(p,1.)).xyz*.5+.5;
  vec3 ds=(lightVP*vec4(dp,0.)).xyz*.5;
  vec3 fog=vec3(0.);
  float trans=1.;
  for(int i=0;i<32;i++){
    float f=noise(p.xz*.3+vec2(clock*.09,p.y*.52));
    float height=max(0.,p.y-tide);
    float density=haze*(.019+.009*f+.112*exp(-height*1.08)*f*f);
    float tr=exp(-density*dt);
    float l=shadow(uvw);
    vec3 inscatter=vec3(.34,.52,.51)+beams*l*vec3(1.,.785,.405)*(.42+glow*1.52+pow(cosA,92.)*1.7);
    fog+=trans*(1.-tr)*inscatter;
    trans*=tr;
    p+=dp;
    uvw+=ds;
  }
  col=col*trans+fog;
  if(season>2.5)col=mix(col,vec3(dot(col,vec3(.28,.61,.11)))*vec3(.91,1.,1.13),.47);
  else if(season>1.5)col*=vec3(1.11,.985,.89);
  col=max(vec3(0.),col-.024);
  col=pow(col,vec3(1.08,1.07,1.06));
  col=col*(1.28+.22*col)/(.99+.55*col);
  col*=1.-.33*dot(uv-.5,uv-.5);
  gl_FragColor=vec4(col+.011*(jitter-.5),1.);
}`;
