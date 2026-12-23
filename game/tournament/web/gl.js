/* Az utolsó pékség 3 – megjelenítő: képregényes árnyalás, árnyék, tükröződés, ragyogás */
'use strict';
const KOZOS = `
float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float hs3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1)*.3+ns(p*4.3)*.15;}
`, FENY = `
uniform vec3 uEye,uKey,uKeyC,uAmbA,uAmbB,uFogC;uniform vec4 uPL[8];uniform vec4 uPC[8];uniform highp sampler2DShadow uSh;uniform mat4 uShM;uniform float uFog,uT,uDark;
float shd(vec3 w,vec3 n){vec4 p=uShM*vec4(w+n*.025,1.);vec3 q=p.xyz*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;float s=0.;for(int i=0;i<4;i++)s+=texture(uSh,vec3(q.xy+vec2(float(i&1)-.5,float(i>>1)-.5)*.0011,q.z-.0018));return s*.25;}
`;
const VS_K = `#version 300 es
precision highp float;precision highp sampler2D;layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aC;layout(location=3)in uvec4 aB;layout(location=4)in vec4 aW;layout(location=5)in float aM;
uniform sampler2D uB;uniform mat4 uVP;uniform float uOut;uniform vec2 uPx;out vec3 vW,vN,vL;out vec4 vC;flat out float vM;
mat4 bm(uint i){int k=int(i)*3;vec4 a=texelFetch(uB,ivec2(k,0),0),b=texelFetch(uB,ivec2(k+1,0),0),c=texelFetch(uB,ivec2(k+2,0),0);return mat4(a.x,b.x,c.x,0,a.y,b.y,c.y,0,a.z,b.z,c.z,0,a.w,b.w,c.w,1);}
void main(){vec3 p=aP*4.0958984;mat4 m=bm(aB.x)*aW.x+bm(aB.y)*aW.y+bm(aB.z)*aW.z+bm(aB.w)*aW.w;vec4 w=m*vec4(p,1.);vN=normalize(mat3(m)*aN.xyz);vW=w.xyz;vL=p;vC=aC;vM=aM;gl_Position=uVP*w;if(uOut>0.){vec2 n=(uVP*vec4(vN,0.)).xy;gl_Position.xy+=normalize(n+1e-5)*uPx*uOut*(.55+.45*aC.a)*clamp(gl_Position.w*.35,.6,1.5);gl_Position.z+=.0006*gl_Position.w;}}`;
const FS_K = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 vW,vN,vL;in vec4 vC;flat in float vM;layout(location=0)out vec4 o;uniform vec4 uFl,uRu;uniform float uFe;uniform sampler2D uGt;uniform vec3 uGv;uniform vec3 uTint;uniform float uOut,uPiszok;
${KOZOS}${FENY}
void main(){vec3 c=pow(vC.rgb,vec3(2.2)),n=normalize(vN),V=normalize(uEye-vW);int m=int(vM+.5);float gl=.12,sh=14.,met=0.,rough=1.,em=0.;
 if(uOut>0.){o=vec4(mix(c*.05,vec3(.012,.008,.014),.7)+uFl.rgb*uFl.a*.4,1.);return;}
 vec3 P=vL;
 if(m==0){float t=fb(P*38.);c*=.86+.28*t;c=mix(c,c*vec3(1.12,.8,.74),smoothstep(.62,.8,ns(P*9.))*.35);n=normalize(n+(vec3(ns(P*160.),ns(P*160.+7.),ns(P*160.+13.))-.5)*.22);gl=.3;sh=22.;}
 else if(m==1){float a=sin(P.x*900.)*sin(P.y*900.);c*=.93+.07*a;c*=.85+.3*fb(P*14.);gl=.04;}
 else if(m==2){float f=ns(vec3(P.x*150.,P.y*36.,P.z*150.));c*=.5+.95*f;n=normalize(n+(vec3(ns(P*vec3(170,40,170)),ns(P*vec3(170,40,170)+5.),ns(P*vec3(170,40,170)+9.))-.5)*.8);gl=.1;sh=9.;}
 else if(m==3){vec3 q=P*vec3(17.,15.,17.);vec3 i=floor(q);float d=9.,d2=9.;float id=0.;for(int k=0;k<27;k++){vec3 g=vec3(k%3-1,(k/3)%3-1,k/9-1);vec3 r=vec3(hs3(i+g),hs3(i+g+17.),hs3(i+g+41.));float e=length(g+r-fract(q));if(e<d){d2=d;d=e;id=r.x;}else if(e<d2)d2=e;}float w=ns(P*70.)*.16;float ring=smoothstep(.46+w,.41+w,d)*smoothstep(.17,.23,d-w*.3);float mid=smoothstep(.24,.17,d-w*.3);float f=ns(vec3(P.x*180.,P.y*50.,P.z*180.));c*=.72+.5*f;c=mix(c,vec3(.36,.15,.045)*(.7+.5*f),mid);c=mix(c,vec3(.022,.012,.01),ring*step(.12,id));n=normalize(n+(vec3(f,ns(P*vec3(180,50,180)+5.),ns(P*vec3(180,50,180)+9.))-.5)*.5);gl=.14;sh=10.;}
 else if(m==4){met=1.;gl=1.3;sh=46.;c*=.8+.3*ns(P*60.);}
 else if(m==5){gl=1.;sh=70.;}
 else if(m==6){float a=atan(P.x,P.z)*.16;float s=step(.5,fract(P.x*6.4+.25+sin(P.y*9.)*.012));c=mix(vec3(.17,.028,.42),vec3(.82,.8,.84),s);c*=.8+.35*fb(P*13.);c*=.95+.05*sin(P.y*1100.);c=mix(c,vec3(.09,.05,.035),smoothstep(.56,.74,fb(P*7.+3.))*.75);gl=.05;}
 else if(m==7){c*=.72+.55*ns(P*vec3(420.,120.,420.));c=mix(c,c*1.8+.03,smoothstep(.55,.8,fb(P*8.))*.5);gl=.04;}
 else if(m==8){gl=.5;sh=120.;c*=.8;}
 else if(m==9){vec2 u=vec2(atan(P.x-sign(P.x)*.1,P.y)*9.,P.z*95.);u.x+=step(.5,fract(u.y*.5))*.5;vec2 f=fract(u)-.5;float d=max(abs(f.x)*1.1+abs(f.y),0.);c*=mix(1.15,.28,smoothstep(.4,.56,d));c=mix(c,c*vec3(.4,.28,.16),step(.55,hs(floor(u))));gl=.9;sh=40.;}
 else if(m==10){float r=fract(P.y*0.+length(P)*62.);c*=.62+.5*smoothstep(.0,.35,r)*smoothstep(1.,.75,r);c*=.85+.3*fb(P*30.);gl=.35;sh=20.;}
 else if(m==11){float f=ns(vec3(P.x*260.,P.y*22.,P.z*60.));c*=.45+1.1*f;n=normalize(n+(f-.5)*.35);gl=.75;sh=26.;}
 else if(m==12){gl=.55;sh=16.;c*=.8+.3*fb(P*11.);n=normalize(n+(vec3(fb(P*22.),fb(P*22.+4.),fb(P*22.+8.))-.5)*.35);}
 else if(m==13){vec2 u=vec2(atan(P.x,P.z)*3.2,P.y*11.);u.x+=step(1.,mod(floor(u.y),2.))*.5;vec2 f=fract(u)-.5;f*=vec2(1.25,1.25);f.y-=.08;float h=f.x*f.x+pow(f.y+.0-sqrt(abs(f.x))*.55,2.);c=mix(c,vec3(.75,.02,.05),step(h,.05));gl=.04;}
 else if(m==14){em=1.;}
 else if(m==15){c*=.6+.7*ns(vec3(P.x*90.,P.y*9.,P.z*90.));gl=.3;sh=26.;}
 else if(m==16){gl=2.2;sh=60.;met=.35;}
 else if(m==17){vec3 q=P*vec3(15.,14.,15.);vec3 i=floor(q);vec3 f=fract(q)-.5-(vec3(hs3(i),hs3(i+3.),hs3(i+7.))-.5)*.4;float r=length(f),g=atan(f.y,f.x+f.z);float pe=.2+.09*cos(g*5.);float h=hs3(i+11.);vec3 k=h<.33?vec3(.75,.05,.1):h<.66?vec3(.85,.55,.05):vec3(.8,.75,.8);c=mix(c,vec3(.05,.22,.05),smoothstep(.36,.3,r)*step(.4,fract(g*.8)));c=mix(c,k,step(r,pe));c=mix(c,vec3(.8,.6,.05),step(r,.07));c*=.85+.25*fb(P*12.);gl=.05;}
 else if(m==18){float s=step(.5,fract(P.y*5.5));c=mix(vec3(.012,.24,.05),vec3(.8,.82,.78),s);c*=.8+.35*fb(P*13.);gl=.05;}
 else if(m==19){float u=atan(P.x,P.z)*7.+P.x*8.;c=mix(c,c*3.+.12,step(.88,fract(u*1.6)));c*=.88+.2*fb(P*14.);gl=.1;}
 else if(m==20){float u=step(.5,fract(P.x*11.+P.z*4.)),v=step(.5,fract(P.y*11.));c*=.45+.4*u+.4*v;c*=.85+.25*ns(P*400.);gl=.04;}
 else if(m==21){float f=ns(vec3(P.x*190.,P.y*14.,P.z*190.));c*=.4+1.1*f;n=normalize(n+(f-.5)*.9);gl=.12;}
 else if(m==22){vec2 u=vec2(atan(P.x,P.z)*7.,P.y*36.);u.x+=step(1.,mod(floor(u.y),2.))*.5;vec2 f=fract(u)-vec2(.5,.95);float d=length(f*vec2(1.,.8));c*=mix(1.25,.45,smoothstep(.35,.8,d));c=mix(c,c*1.7+.02,smoothstep(.7,.9,fb(P*7.)));gl=1.1;sh=46.;}
 else if(m==23){vec2 u=vec2(atan(P.x,P.z)*16.,P.y*70.);u.y+=abs(fract(u.x)-.5)*1.2;c*=.6+.6*smoothstep(.0,.35,abs(fract(u.y)-.5));gl=.04;}
 float kf=0.;if(uFe>.6&&m==0){vec2 u=vec2(P.x+P.z*.55,P.y+P.z*.2)*30.;vec2 i=floor(u),f=fract(u)-.5;float h=hs(i),w=h<.4?abs(f.x):h<.8?abs(f.y):min(abs(f.x),abs(f.y));kf=smoothstep(.14,.05,w)+(h>.8?smoothstep(.24,.16,length(f)):0.);kf*=step(.42,fb(P*7.+3.))*clamp((uFe-.6)*2.6,0.,1.);}
 if(uRu.a>4.5){vec4 t=texture(uGt,vec2(uGv.z*atan(P.x,P.z)/6.2832+.5,(P.y-uGv.x)/(uGv.y-uGv.x)));c=pow(t.rgb,vec3(2.2))*(.86+.2*fb(P*26.));em=0.;gl=.05;}else if(uRu.a>2.5){em=0.;}else if(uRu.a>.5&&em<.5){float y=dot(c,vec3(.3,.59,.11));c=mix(c,uRu.a>1.5?uRu.rgb*(y*1.1+.3):uRu.rgb*(sqrt(y)*1.25+.08),.9);if(uRu.a>1.5){met=1.;gl=1.2;sh=40.;}}
 c*=uTint;c=mix(c,vec3(.05,.035,.03),uPiszok*smoothstep(.5,.72,fb(P*9.+11.)));
 float ao=m==0?mix(vC.a,1.,.55):vC.a;float nl=dot(n,uKey),s=shd(vW,n);
 float d=smoothstep(-.04,.1,nl)*.62+smoothstep(.42,.6,nl)*.38;d*=s;
 vec2 hp=gl_FragCoord.xy;float ht=smoothstep(.35,.65,abs(fract((hp.x+hp.y)*.16)-.5)*2.);float tr=smoothstep(.0,.14,d)*(1.-smoothstep(.14,.6,d));
 vec3 L=mix(uAmbB,uAmbA,n.y*.5+.5)*(ao*.75+.25)+uKeyC*d*(.4+.6*ao);
 vec3 R=reflect(-V,n);vec3 sp=uKeyC*pow(max(dot(R,uKey),0.),sh)*s;
 for(int i=0;i<8;i++){vec3 l=uPL[i].xyz-vW;float r=length(l);l/=r;float a=uPC[i].a*pow(clamp(1.-r/uPL[i].w,0.,1.),2.);if(a<=0.)continue;float q=dot(n,l);L+=uPC[i].rgb*a*(smoothstep(-.1,.25,q)*.7+smoothstep(.5,.65,q)*.3)*(.3+.7*ao);sp+=uPC[i].rgb*a*pow(max(dot(R,l),0.),sh)*.8;}
 L*=mix(1.,.86+.14*ht,tr*.6);
 float fr=pow(1.-max(dot(n,V),0.),3.);vec3 env=mix(vec3(.03,.025,.05),vec3(.5,.55,.7),smoothstep(-.3,.8,R.y))*.5+vec3(.9,.5,.2)*smoothstep(.75,.95,sin(R.x*5.+R.y*2.))*.35;
 vec3 q=c*L*(1.-met*.65)+sp*gl*mix(vec3(1.),c*2.,met)+env*c*met*1.4+fr*mix(vec3(.35,.38,.55),c+.2,.35)*(uAmbA*1.7+uKeyC*.22)*(.35+.65*ao);
 if(m==16)q+=c*.25+env*.35;if(em>0.)q=c*5.;
 if(kf>0.)q=mix(q,vec3(5.,.3,.12),min(1.,kf)*.9);if(uRu.a>2.5&&uRu.a<4.5){float y=dot(vC.rgb,vec3(.33));q=mix(q,uRu.rgb,(1.-smoothstep(.5,.8,y))*(uRu.a-2.9));}q=mix(q,uFl.rgb*(1.2+fr),uFl.a);float f=1.-exp(-length(uEye-vW)*uFog);q=mix(q,uFogC,f*.7);o=vec4(q,1.);}`;
const VS_E = `#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;layout(location=3)in vec3 aU;layout(location=6)in mat4 iM;layout(location=10)in vec4 iC;
uniform mat4 uVP;uniform float uOut;uniform vec2 uPx;out vec3 vW,vN,vU,vL;out vec4 vC;flat out vec4 vI;
void main(){vec4 w=iM*vec4(aP,1.);vW=w.xyz;vL=aP;vN=normalize(mat3(iM)*aN);vU=aU;vC=aC;vI=iC;gl_Position=uVP*w;if(uOut>0.){vec2 n=(uVP*vec4(vN,0.)).xy;gl_Position.xy+=normalize(n+1e-5)*uPx*uOut*clamp(gl_Position.w*.35,.6,1.5);gl_Position.z+=.0008*gl_Position.w;}}`;
const FS_E = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 vW,vN,vU,vL;in vec4 vC;flat in vec4 vI;layout(location=0)out vec4 o;uniform sampler2D uTx,uRf;uniform vec2 uRes;uniform float uOut,uRef,uTuk,uAl;uniform vec4 uRep[6];
${KOZOS}${FENY}
void main(){if(uOut>0.){o=vec4(.01,.008,.014,1.);return;}
 vec3 c=pow(vC.rgb,vec3(2.2))*vI.rgb,n=normalize(vN),V=normalize(uEye-vW);int m=int(vU.z+.5);float gl=.1,sh=16.,em=0.,al=1.,rf=0.;vec3 a=abs(n);vec2 u=a.y>.6?vW.xz:a.x>.6?vW.zy:vW.xy;vec2 ul=a.y>.6?vL.xz:a.x>.6?vL.zy:vL.xy;
 if(m==1){vec2 t=u*vec2(3.3,5.);t.x+=step(1.,mod(floor(t.y),2.))*.5;vec2 f=fract(t);float g=min(min(f.x,1.-f.x)*1.5,min(f.y,1.-f.y));float k=smoothstep(.02,.055,g);vec2 id=floor(t);float r=hs(id);c*=mix(.32,.84+r*.26,k);c=mix(c,vec3(.10,.085,.07),step(.955,hs(id+3.7))*.9);c*=1.-.6*smoothstep(1.1,.0,vW.y)*fb(vec3(u*2.,1.));c*=.72+.42*fb(vec3(u*1.3,4.));gl=.6*k;sh=34.;n=normalize(n+(vec3(r,hs(id+9.),.5)-.5)*.05);}
 else if(m==2){vec2 t=u*1.55;vec2 f=fract(t);float g=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float k=smoothstep(.006,.02,g);vec2 id=floor(t);float r=hs(id);c*=mix(.3,.78+r*.3,k);float gr=fb(vec3(u*1.1,2.)),wet=smoothstep(.42,.62,fb(vec3(u*.62,9.)));c*=.55+.6*gr;c=mix(c,vec3(.035,.03,.03),smoothstep(.93,.96,hs(floor(u*9.))) *.6);c*=mix(1.,.45,wet);rf=mix(.10,.62,wet)*k;gl=.2+wet;sh=60.;n=normalize(n+(vec3(ns(vec3(u*30.,1.)),.5,ns(vec3(u*30.,5.)))-.5)*mix(.09,.02,wet));
   for(int i=0;i<6;i++){if(uRep[i].w<=0.)continue;vec2 q=u-uRep[i].xy;float R=uRep[i].z,d=length(q);if(d<R){float an=atan(q.y,q.x),w=ns(vec3(q*6.,float(i)*7.));float ray=abs(fract(an*1.43+w*.55+float(i)*.37)-.5)*d;float ring=abs(fract(d*2.6+w*.6)-.5)*.35;float cr=min(ray,ring);float z=smoothstep(.035,.0,cr)*smoothstep(R,R*.35,d)*uRep[i].w;c*=1.-z*.92;rf*=1.-z;c=mix(c,c*.55,smoothstep(.45,.0,d)*uRep[i].w);}}}
 else if(m==3){c*=.6+.6*fb(vec3(u*1.7,3.));c*=.86+.2*ns(vec3(u*24.,1.));c*=1.-.45*smoothstep(.55,.8,fb(vec3(u.x*3.,u.y*.4,8.)));gl=.05;}
 else if(m==4){float b=ns(vec3(ul.x*4.,ul.y*220.,1.));c*=.72+.4*b;c*=.78+.35*fb(vL*7.);gl=1.1;sh=38.;rf=.0;}
 else if(m==5){em=1.;}
 else if(m==6){vec4 t=texture(uTx,vU.xy);c=pow(t.rgb,vec3(2.2))*vI.rgb;c*=.82+.25*fb(vec3(u*5.,1.));gl=.15;if(t.a<.3)discard;}
 else if(m==7){vec4 t=texture(uTx,vU.xy);if(t.a<.12)discard;c=pow(t.rgb,vec3(2.2))*vI.rgb;em=2.;}
 else if(m==8){al=.22;gl=2.4;sh=80.;c=vec3(.5,.7,.75)*.35;}
 else if(m==9){c*=.65+.6*ns(vec3(ul.x*8.,ul.y*110.,2.));c*=.85+.3*fb(vL*9.);gl=.18;}
 else if(m==10){float s=step(.5,fract((u.x+u.y)*2.4));c=mix(vec3(.02),vec3(.85,.55,.03),s)*(.6+.5*fb(vec3(u*3.,1.)));gl=.2;}
 else if(m==11){c*=.55+.75*fb(vL*16.);float p=ns(vL*70.);c=mix(c,vec3(.9,.8,.62),smoothstep(.72,.85,p)*.5);gl=.22;sh=20.;}
 else if(m==12){c*=.8+.3*fb(vL*11.);gl=.75;sh=42.;}
 else if(m==13){vec2 t=u*vec2(1.,8.);c*=.55+.5*smoothstep(.1,.3,fract(t.y))*smoothstep(1.,.8,fract(t.y));gl=.8;sh=30.;}
 float s=shd(vW,n),nl=max(dot(n,uKey),0.);float d=(smoothstep(.0,.16,nl)*.55+nl*.45)*s;
 vec3 L=mix(uAmbB,uAmbA,n.y*.5+.5)*vC.a+uKeyC*d;vec3 R=reflect(-V,n);vec3 sp=uKeyC*pow(max(dot(R,uKey),0.),sh)*s*gl;
 for(int i=0;i<8;i++){vec3 l=uPL[i].xyz-vW;float r=length(l);l/=r;float q=uPC[i].a*pow(clamp(1.-r/uPL[i].w,0.,1.),2.);if(q<=0.)continue;L+=uPC[i].rgb*q*(max(dot(n,l),0.)*.85+.15)*vC.a;sp+=uPC[i].rgb*q*pow(max(dot(R,l),0.),sh)*gl;}
 vec3 q=c*L+sp;if(em==1.)q=c*(1.+vI.a*4.);if(em==2.)q=c*(1.+vI.a*4.);
 if(rf>0.&&uTuk>0.){vec2 g=gl_FragCoord.xy/uRes+n.xz*.045;vec3 r=texture(uRf,g).rgb;float fr=.25+.75*pow(1.-max(dot(vec3(0,1,0),V),0.),2.);q+=r*rf*fr*uTuk;}
 float f=1.-exp(-max(length(uEye-vW)-3.,0.)*uFog);q=mix(q,uFogC*(1.+em),f*(em>0.?.35:1.));o=vec4(q,al*uAl);}`;
const VS_P = `#version 300 es
precision highp float;layout(location=0)in vec2 aP;layout(location=1)in vec4 iP;layout(location=2)in vec4 iC;layout(location=3)in vec4 iK;uniform mat4 uVP;uniform vec3 uR,uU;out vec2 vU;out vec4 vC;flat out float vK;
void main(){float c=cos(iK.x),s=sin(iK.x);vec2 p=vec2(aP.x*iK.z,aP.y);p=vec2(p.x*c-p.y*s,p.x*s+p.y*c)*iP.w;vU=aP;vC=iC;vK=iK.y;gl_Position=uVP*vec4(iP.xyz+uR*p.x+uU*p.y,1.);}`;
const FS_P = `#version 300 es
precision highp float;in vec2 vU;in vec4 vC;flat in float vK;out vec4 o;${KOZOS}
void main(){float r=length(vU),a;int k=int(vK+.5);if(k==0)a=smoothstep(1.,.0,r);else if(k==1){float n=fb(vec3(vU*1.6+vC.rg*9.,vC.a*2.));a=smoothstep(1.,.25,r+(n-.5)*.9)*(.55+.5*n);}else if(k==2)a=smoothstep(1.,.6,abs(vU.x)*1.0+abs(vU.y));else if(k==3){float g=atan(vU.y,vU.x);float st=.42+.5*abs(fract(g*1.114+.2)-.5)*2.;a=smoothstep(st+.05,st-.05,r);}else if(k==4)a=smoothstep(.16,.02,abs(r-.82));else if(k==5)a=smoothstep(1.,.2,abs(vU.y))*smoothstep(1.,.3,abs(vU.x));else a=step(r,.9);
 if(a<.01)discard;o=vec4(vC.rgb,vC.a*a);}`;
const VS_T = `#version 300 es
layout(location=0)in vec2 aP;out vec2 u;void main(){u=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}`;
const FS_B = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D uA;uniform vec2 uD;uniform float uTh;void main(){vec3 c=vec3(0);float w=0.;for(int i=-4;i<=4;i++){float g=exp(-float(i*i)*.12);vec3 t=texture(uA,u+uD*float(i)).rgb;if(uTh>0.){float l=max(t.r,max(t.g,t.b));t*=smoothstep(uTh,uTh+.8,l);t=min(t,vec3(6.));}c+=t*g;w+=g;}o=vec4(c/w,1.);}`;
const FS_F = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D uA,uBl;uniform vec4 uG;uniform vec3 uSz;uniform float uT,uKr,uVi,uTek;${KOZOS}
vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=u;if(uTek>0.){float l=floor(u.y*90.);p.x+=(hs(vec2(l,floor(uT*24.)))-.5)*.06*uTek*step(.6,hs(vec2(l*.3,floor(uT*18.))));p.y+=.006*sin(uT*50.)*uTek;}vec2 d=(p-.5)*uKr;vec3 c=vec3(texture(uA,p+d).r,texture(uA,p).g,texture(uA,p-d).b);c+=texture(uBl,p).rgb*uG.x;c=ac(c*uG.y);float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,uG.z);c*=uSz;c=mix(c,c*c*(3.-2.*c),.35);float v=length((u-.5)*vec2(1.05,1.));c*=1.-smoothstep(.36,.86,v)*uVi;if(uTek>0.)c*=.85+.15*sin(u.y*900.);c+=(hs(u*vec2(917.,613.)+fract(uT))-.5)*.013;o=vec4(pow(max(c,0.),vec3(1./2.2)),1.);}`;
/* az alsónemű réteg magassága (a minta ráfeszítéséhez) */
const GYR = (buf, H) => { const l = H.layers.find(l => l.n === 'gatya'); if (!l) return null; const D = new DataView(buf), o = 4 + D.getUint32(0, true), E = o + H.nv * 24; let a = 9, b = -9; for (let i = l.s; i < l.s + l.c; i += 3) { const y = D.getInt16(o + D.getUint32(E + i * 4, true) * 24 + 2, true) / 8000; if (y < a) a = y; if (y > b) b = y; } return [a, b]; };
class Megj {
  constructor(cv) {
    const g = this.g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) throw new Error('webgl2'); this.cv = cv; g.getExtension('EXT_color_buffer_float'); this.hf = g.getExtension('EXT_color_buffer_half_float') || g.getExtension('EXT_color_buffer_float');
    const P = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h) + '\n' + s.slice(0, 200)); g.attachShader(p, h); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(p, i), k = a.name.replace('[0]', ''); u[k] = g.getUniformLocation(p, a.name); } return { p, u }; };
    this.pK = P(VS_K, FS_K); this.pE = P(VS_E, FS_E); this.pP = P(VS_P, FS_P); const DF = '#version 300 es\nprecision mediump float;out vec4 o;void main(){o=vec4(1.);}'; this.sK = P(VS_K, DF); this.sE = P(VS_E, DF); this.pB = P(VS_T, FS_B); this.pF = P(VS_T, FS_F);
    this.q = g.createVertexArray(); g.bindVertexArray(this.q); const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    this.SR = 1536; this.sT = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.sT); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, this.SR, this.SR); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL]]) g.texParameteri(g.TEXTURE_2D, k, v); this.sF = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.sF); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, this.sT, 0);
    /* részecskék */
    this.PN = 1400; this.pd = new Float32Array(this.PN * 12); this.pv = g.createVertexArray(); g.bindVertexArray(this.pv); g.bindBuffer(g.ARRAY_BUFFER, b); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); this.pb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.pb); g.bufferData(g.ARRAY_BUFFER, this.pd.byteLength, g.DYNAMIC_DRAW); for (let i = 0; i < 3; i++) { g.enableVertexAttribArray(1 + i); g.vertexAttribPointer(1 + i, 4, g.FLOAT, false, 48, i * 16); g.vertexAttribDivisor(1 + i, 1); } g.bindVertexArray(null);
    this.tx = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.tx); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
    this.sk = 1; this.tuk = 1; this.meret(1); this.env = { key: nr([-.35, .8, .55]), keyC: [1.05, .95, .82], ambA: [.3, .32, .44], ambB: [.14, .1, .14], fogC: [.03, .035, .06], fog: .02, pl: [], rep: [] }; this.post = { bl: .55, ex: 1, sat: 1.12, sz: [1, 1, 1], kr: .002, vi: .75, tek: 0 }; this.egy = { v: null };
  }
  tex(cv) { const g = this.g; g.bindTexture(g.TEXTURE_2D, this.tx); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, cv); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); }
  cel(w, h, d) { const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); if (this.hf) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, w, h, 0, g.RGBA, g.HALF_FLOAT, null); else g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); let r = null; if (d) { r = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, r); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, w, h); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, r); } return { t, f, r, w, h }; }
  meret(s) { const g = this.g; for (const c of [this.A, this.R, this.B1, this.B2]) if (c) { g.deleteTexture(c.t); g.deleteFramebuffer(c.f); if (c.r) g.deleteRenderbuffer(c.r); } const w = max(320, this.cv.width), h = max(180, this.cv.height), W = Math.round(w * s), HH = Math.round(h * s); this.A = this.cel(W, HH, 1); this.R = this.cel(max(2, W >> 2), max(2, HH >> 2), 1); this.B1 = this.cel(max(2, W >> 2), max(2, HH >> 2)); this.B2 = this.cel(max(2, W >> 2), max(2, HH >> 2)); this.sk = s; }
  /* harcos hálója */
  modell(buf) { const g = this.g, n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), v = g.createVertexArray(), S = 24; g.bindVertexArray(v); const a = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, a); g.bufferData(g.ARRAY_BUFFER, new Uint8Array(buf, 4 + n, H.nv * S), g.STATIC_DRAW); const A = (i, c, t, r, o) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, c, t, r, S, o); }; A(0, 3, g.SHORT, true, 0); A(5, 1, g.UNSIGNED_SHORT, false, 6); A(1, 4, g.BYTE, true, 8); A(2, 4, g.UNSIGNED_BYTE, true, 12); g.enableVertexAttribArray(3); g.vertexAttribIPointer(3, 4, g.UNSIGNED_BYTE, S, 16); A(4, 4, g.UNSIGNED_BYTE, true, 20); const e = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, e); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint8Array(buf, 4 + n + H.nv * S, H.ni * 4), g.STATIC_DRAW); g.bindVertexArray(null); return Object.assign(H, { v, bf: [a, e], fejt: typeof FEJT === 'function' ? FEJT(buf, H) : null, gy: GYR(buf, H) }); }
  csontTex(n) { const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA32F, n * 3, 1); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); return { t, n, d: new Float32Array(n * 12) }; }
  csontFel(c) { const g = this.g; g.bindTexture(g.TEXTURE_2D, c.t); g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, c.n * 3, 1, g.RGBA, g.FLOAT, c.d); }
  /* helyszín- és tárgyháló: d = [px,py,pz,nx,ny,nz,r,g,b,ao,u,v,m] ×n */
  halo(d, idx, N = 1) { const g = this.g, v = g.createVertexArray(); g.bindVertexArray(v); const a = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, a); g.bufferData(g.ARRAY_BUFFER, new Float32Array(d), g.STATIC_DRAW); const S = 52; [[0, 3, 0], [1, 3, 12], [2, 4, 24], [3, 3, 40]].forEach(([i, c, o]) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, c, g.FLOAT, false, S, o); }); const ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, ib); g.bufferData(g.ARRAY_BUFFER, N * 80, g.DYNAMIC_DRAW); for (let i = 0; i < 5; i++) { g.enableVertexAttribArray(6 + i); g.vertexAttribPointer(6 + i, 4, g.FLOAT, false, 80, i * 16); g.vertexAttribDivisor(6 + i, 1); } const e = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, e); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), g.STATIC_DRAW); g.bindVertexArray(null); return { v, n: idx.length, ib, N, k: 0, d: new Float32Array(N * 20), friss: 1 }; }
  /* egy kép: lista = { kar:[{m,b,lat,fl,tint,pi}], env:[{h,out,al}], resz:n, cam:{e,c,fov,roll} } */
  kep(L) {
    const g = this.g, A = this.A, E = this.env, C = L.cam, asp = this.cv.width / this.cv.height, V = M4.look(C.e, C.c, C.roll || 0), Pr = M4.per(C.fov, asp, .08, 90), VP = M4.mul(Pr, V); this.VP = VP; this.V = V;
    for (const e of L.env) if (e.h.friss) { g.bindBuffer(g.ARRAY_BUFFER, e.h.ib); g.bufferSubData(g.ARRAY_BUFFER, 0, e.h.d.subarray(0, e.h.k * 20)); e.h.friss = 0; }
    const S = M4.mul(M4.ort(-5.2, 5.2, -5.2, 5.2, .1, 24), M4.look(add(L.koz, mul(E.key, 11)), L.koz)); g.enable(g.DEPTH_TEST); g.disable(g.BLEND); g.enable(g.CULL_FACE); g.cullFace(g.BACK); g.depthMask(true);
    g.bindFramebuffer(g.FRAMEBUFFER, this.sF); g.viewport(0, 0, this.SR, this.SR); g.clear(g.DEPTH_BUFFER_BIT); g.enable(g.POLYGON_OFFSET_FILL); g.polygonOffset(1.5, 2);
    g.useProgram(this.sK.p); g.uniformMatrix4fv(this.sK.u.uVP, false, S); g.uniform1f(this.sK.u.uOut, 0); g.uniform1i(this.sK.u.uB, 0); g.activeTexture(g.TEXTURE0); this.arny = 1; for (const k of L.kar) this.kar(k); this.arny = 0; g.useProgram(this.sE.p); g.uniformMatrix4fv(this.sE.u.uVP, false, S); g.uniform1f(this.sE.u.uOut, 0); for (const e of L.env) if (e.arn) this.en(e); g.disable(g.POLYGON_OFFSET_FILL);
    const kozos = (p, eye) => { const u = p.u; g.uniform3fv(u.uEye, eye); g.uniform3fv(u.uKey, E.key); g.uniform3fv(u.uKeyC, E.keyC); g.uniform3fv(u.uAmbA, E.ambA); g.uniform3fv(u.uAmbB, E.ambB); g.uniform3fv(u.uFogC, E.fogC); g.uniform1f(u.uFog, E.fog); g.uniform1f(u.uT, L.t); g.uniformMatrix4fv(u.uShM, false, S); const a = new Float32Array(32), b = new Float32Array(32); E.pl.slice(0, 8).forEach((l, i) => { a.set([l.p[0], l.p[1], l.p[2], l.r], i * 4); b.set([l.c[0], l.c[1], l.c[2], l.i], i * 4); }); g.uniform4fv(u.uPL, a); g.uniform4fv(u.uPC, b); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.sT); g.uniform1i(u.uSh, 1); };
    const szin = (vp, eye, tuk, w, h) => {
      g.useProgram(this.pE.p); let u = this.pE.u; kozos(this.pE, eye); g.uniformMatrix4fv(u.uVP, false, vp); g.uniform1f(u.uOut, 0); g.uniform1f(u.uAl, 1); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, this.tx); g.uniform1i(u.uTx, 2); g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, tuk ? this.tx : this.R.t); g.uniform1i(u.uRf, 3); g.uniform2f(u.uRes, w, h); g.uniform1f(u.uTuk, tuk ? 0 : this.tuk); const rp = new Float32Array(24); E.rep.slice(-6).forEach((r, i) => rp.set(r, i * 4)); g.uniform4fv(u.uRep, rp);
      for (const e of L.env) if (!e.at && !(tuk && e.padlo)) { if (e.ket) g.disable(g.CULL_FACE); this.en(e); if (e.ket) g.enable(g.CULL_FACE); }
      if (!tuk) { g.uniform1f(u.uOut, 1.5); g.uniform2f(u.uPx, 2 / w * h / 540, 2 / h * h / 540); g.cullFace(g.FRONT); for (const e of L.env) if (e.out) this.en(e); g.cullFace(g.BACK); }
      g.useProgram(this.pK.p); u = this.pK.u; kozos(this.pK, eye); g.uniform1i(u.uGt, 4); g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, this.tx); g.activeTexture(g.TEXTURE0); g.uniformMatrix4fv(u.uVP, false, vp); g.uniform1i(u.uB, 0); g.uniform2f(u.uPx, 2 / w * h / 540, 2 / h * h / 540); for (const o of tuk ? [0] : [0, 2.1]) { g.uniform1f(u.uOut, o); g.cullFace(o ? g.FRONT : g.BACK); for (const k of L.kar) { if (tuk && k.kis) continue; g.uniform4fv(u.uFl, k.fl || [0, 0, 0, 0]); g.uniform3fv(u.uTint, k.tint || [1, 1, 1]); g.uniform1f(u.uPiszok, k.pi || 0); g.uniform1f(u.uFe, k.fe || 0); this.kar(k); } } g.cullFace(g.BACK);
      g.enable(g.BLEND); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false); if (!tuk) { g.useProgram(this.pE.p); g.uniform1f(this.pE.u.uOut, 0); for (const e of L.env) if (e.at) { g.uniform1f(this.pE.u.uAl, e.al || 1); this.en(e); } }
      this.resz(L, vp, tuk); g.depthMask(true); g.disable(g.BLEND);
    };
    const fc = E.fogC; g.clearColor(fc[0], fc[1], fc[2], 1);
    if (this.tuk > 0) { const F = M4.id(); F[5] = -1; const V2 = M4.mul(V, F); g.bindFramebuffer(g.FRAMEBUFFER, this.R.f); g.viewport(0, 0, this.R.w, this.R.h); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.frontFace(g.CW); this.ff = 1; szin(M4.mul(Pr, V2), [C.e[0], -C.e[1], C.e[2]], 1, this.R.w, this.R.h); g.frontFace(g.CCW); this.ff = 0; }
    g.bindFramebuffer(g.FRAMEBUFFER, A.f); g.viewport(0, 0, A.w, A.h); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); szin(VP, C.e, 0, A.w, A.h);
    g.disable(g.DEPTH_TEST); g.disable(g.CULL_FACE); g.bindVertexArray(this.q); g.activeTexture(g.TEXTURE0); g.useProgram(this.pB.p); g.uniform1i(this.pB.u.uA, 0); const bl = (s, d, x, y, th) => { g.bindFramebuffer(g.FRAMEBUFFER, d.f); g.viewport(0, 0, d.w, d.h); g.bindTexture(g.TEXTURE_2D, s.t); g.uniform2f(this.pB.u.uD, x, y); g.uniform1f(this.pB.u.uTh, th); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }; bl(A, this.B1, 1.3 / this.B1.w, 0, .95); bl(this.B1, this.B2, 0, 1.3 / this.B1.h, 0); bl(this.B2, this.B1, 2.6 / this.B1.w, 0, 0); bl(this.B1, this.B2, 0, 2.6 / this.B1.h, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, this.cv.width, this.cv.height); g.useProgram(this.pF.p); const u = this.pF.u, o = this.post; g.bindTexture(g.TEXTURE_2D, A.t); g.uniform1i(u.uA, 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.B2.t); g.uniform1i(u.uBl, 1); g.uniform4f(u.uG, o.bl, o.ex, o.sat, 0); g.uniform3fv(u.uSz, o.sz); g.uniform1f(u.uT, L.t); g.uniform1f(u.uKr, o.kr); g.uniform1f(u.uVi, o.vi); g.uniform1f(u.uTek, o.tek); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.bindVertexArray(null);
  }
  kar(k) { const g = this.g; if (k.tuk) g.frontFace(this.ff ? g.CCW : g.CW); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, k.b.t); g.bindVertexArray(k.m.v); let s = -1, c = 0, rr = 0; const ki = () => { if (c) g.drawElements(g.TRIANGLES, c, g.UNSIGNED_INT, s * 4); }; for (const l of k.m.layers) if (k.lat ? k.lat(l.n, l.hide) : !l.hide) { const r = this.arny ? 0 : k.gt && l.n === 'gatya' ? 5 : k.fe >= .4 && (l.n === 'szem' || l.n === 'szemuveg') ? 2 : k.ru && k.rue(l.n) ? 1 : 0; if (s + c === l.s && c && r === rr) c += l.c; else { ki(); if (r !== rr) { if (r === 5) { g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, k.gt); g.uniform1i(this.pK.u.uGt, 4); g.uniform3f(this.pK.u.uGv, k.m.gy[0], k.m.gy[1], k.tuk ? -1 : 1); g.activeTexture(g.TEXTURE0); } g.uniform4fv(this.pK.u.uRu, r === 5 ? [0, 0, 0, 5] : r === 2 ? [9, .3, .08, 2.9 + min(1, k.fe * 1.6 - .2)] : r ? k.ru : [0, 0, 0, 0]); rr = r; } s = l.s; c = l.c; } } ki(); if (rr) g.uniform4fv(this.pK.u.uRu, [0, 0, 0, 0]); if (k.tuk) g.frontFace(this.ff ? g.CW : g.CCW); }
  torolM(m) { const g = this.g; g.deleteVertexArray(m.v); for (const b of m.bf || []) g.deleteBuffer(b); }
  en(e) { if (!e.h.k) return; const g = this.g; g.bindVertexArray(e.h.v); g.drawElementsInstanced(g.TRIANGLES, e.h.n, g.UNSIGNED_INT, 0, e.h.k); }
  resz(L, vp, tuk) { const g = this.g, R = L.resz; if (!R || !R.length) return; const V = this.V, u = this.pP.u, d = this.pd; g.useProgram(this.pP.p); g.uniformMatrix4fv(u.uVP, false, vp); g.uniform3f(u.uR, V[0], V[4], V[8]); g.uniform3f(u.uU, V[1], V[5], V[9]); g.bindVertexArray(this.pv); g.bindBuffer(g.ARRAY_BUFFER, this.pb); for (const add of [0, 1]) { let n = 0; for (const p of R) if ((p.a ? 1 : 0) === add && n < this.PN) { const o = n++ * 12; d[o] = p.x; d[o + 1] = p.y; d[o + 2] = p.z; d[o + 3] = p.s; d[o + 4] = p.c[0]; d[o + 5] = p.c[1]; d[o + 6] = p.c[2]; d[o + 7] = p.al; d[o + 8] = p.r || 0; d[o + 9] = p.k || 0; d[o + 10] = p.w || 1; } if (!n) continue; g.bufferSubData(g.ARRAY_BUFFER, 0, d.subarray(0, n * 12)); g.blendFunc(g.SRC_ALPHA, add ? g.ONE : g.ONE_MINUS_SRC_ALPHA); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); } }
}
