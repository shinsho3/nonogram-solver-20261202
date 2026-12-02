import{mkdirSync as MK,readdirSync as RD,readFileSync as RF,writeFileSync as WF}from'node:fs';import{join as JN}from'node:path';const I8=Int8Array,U8=Uint8Array,I3=Int32Array,F6=Float64Array,LG=Math.log,EX=Math.exp,AB=Math.abs,FL=Math.floor,MN=Math.min,MX=Math.max,IM=Math.imul;const E0=new I3(129),F0=new I3(129),FW=new U8(65*129),BW=new U8(65*130),CE=new U8(128),FD=new I3(129),LB=new I8(128),LO=new I8(128);const AL=new F6(129*256),SC=new F6(129),A0=new I3(129),A1=new I3(129);let BC=new F6(256),BP=new F6(256);const bt=c=>{const k=c.length;if(!k)return new U8(0);let l=1,j=0,p=1;for(;j<k;j++)l+=c[j]+1;const t=new U8(l);for(j=0;j<k;j++){for(let i=0;i<c[j];i++)t[p++]=1;p++}return t};const rp=s=>{const ls=s.trim().split('\n'),[W,H]=ls[0].trim().split(/\s+/).map(Number);const pa=l=>{const t=l.trim();return t==='0'||!t?new I3(0):I3.from(t.split(/\s+/).map(Number))};const R=Array.from({length:H},(_,y)=>pa(ls[1+y])),C=Array.from({length:W},(_,x)=>pa(ls[1+H+x]));const mp=cs=>cs.map(c=>{const a=new I3(c.length+1);for(let j=0;j<c.length;j++)a[j+1]=a[j]+c[j]+(j?1:0);return a});const ms=cs=>cs.map(c=>{const a=new I3(c.length+1);for(let j=c.length-1;j>=0;j--)a[j]=a[j+1]+c[j]+(j<c.length-1?1:0);return a});return{W,H,R,C,rP:mp(R),rS:ms(R),cP:mp(C),cS:ms(C),rT:R.map(bt),cT:C.map(bt)};};const sl=(ln,L,cl,mp,ms,ou)=>{const k=cl.length;E0[0]=F0[0]=0;for(let i=0;i<L;i++){const c=ln[i];E0[i+1]=E0[i]+(c===2?1:0);F0[i+1]=F0[i]+(c===1?1:0)}
if(!k){if(F0[L]>0)return 0;ou.fill(2,0,L);return 1}
if(mp[k]>L)return 0;const W1=L+1;FW.fill(0,0,(k+1)*W1);for(let i=0;i<=L;i++){if(F0[i]>0)break;FW[i]=1}
let pf=0;for(let j=1;j<=k;j++){const le=cl[j-1],bd=pf+le+(j>1?1:0),i0=mp[j]>bd?mp[j]:bd,i1=L-ms[j],ro=j*W1,po=(j-1)*W1;let pk=0,fk=-1;for(let i=i0;i<=i1;i++){let ok=pk===1&&ln[i-1]!==1?1:0;if(!ok){const s=i-le;if(E0[i]===E0[s])ok=j===1?FW[s]:ln[s-1]!==1?FW[po+s-1]:0}
if(ok){FW[ro+i]=1;if(fk<0)fk=i}
pk=ok;}
if(fk<0)return 0;pf=fk;}
if(!FW[k*W1+L])return 0;const W2=L+2;BW.fill(0,0,(k+1)*W2);const tf=F0[L];for(let i=L;i>=0;i--){if(F0[i]<tf)break;BW[k*W2+i]=1}
let nl=L;for(let j=k-1;j>=0;j--){const le=cl[j],i0=mp[j]+(j?1:0),bd=nl-le-(j<k-1?1:0),i1=L-ms[j]<bd?L-ms[j]:bd,ro=j*W2,no=(j+1)*W2;let nk=0,lk=-1;for(let i=i1;i>=i0;i--){let ok=nk===1&&ln[i]!==1?1:0;if(!ok){const e=i+le;if(E0[e]===E0[i])ok=j===k-1?BW[no+e]:ln[e]!==1?BW[no+e+1]:0}
if(ok){BW[ro+i]=1;if(lk<0)lk=i}
nk=ok;}
if(lk<0)return 0;nl=lk;}
CE.fill(0,0,L);FD.fill(0,0,L+1);for(let j=0;j<=k;j++){const c0=j?mp[j]:0,c1=j===k?L-1:L-ms[j]-1,fo=j*W1,bo=j*W2+1;for(let c=c0;c<=c1;c++)if(FW[fo+c]&&BW[bo+c])CE[c]=1;}
for(let j=0;j<k;j++){const le=cl[j],s0=mp[j]+(j?1:0),s1=L-ms[j],po=j*W1,no=(j+1)*W2;for(let s=s0;s<=s1;s++){const e=s+le;if(E0[e]!==E0[s])continue;if(j?!FW[po+s-1]||ln[s-1]===1:!FW[s])continue;if(j<k-1?!BW[no+e+1]||ln[e]===1:!BW[no+e])continue;FD[s]++;FD[e]--;}}
let rn=0;for(let c=0;c<L;c++){rn+=FD[c];const f=rn>0,e=CE[c]===1&&ln[c]!==1;if(!f&&!e)return 0;ou[c]=f&&e?0:f?1:2;}
return 1;};const ck=(ln,L,cl)=>{let ci=0,rn=0;for(let i=0;i<L;i++){if(ln[i]===1)rn++;else if(rn){if(ci>=cl.length||cl[ci]!==rn)return 0;ci++;rn=0}}
if(rn){if(ci>=cl.length||cl[ci]!==rn)return 0;ci++}
return ci===cl.length;};const vf=(p,g)=>{const{W,H,R,C}=p;for(let y=0;y<H;y++){const b=y*W;for(let x=0;x<W;x++)LB[x]=g[b+x];if(!ck(LB,W,R[y]))return 0}
for(let x=0;x<W;x++){for(let y=0;y<H;y++)LB[y]=g[y*W+x];if(!ck(LB,H,C[x]))return 0}
return 1;};const pr=(p,g,rD,cD,bg)=>{const{W,H,R,C,rP,rS,cP,cS}=p;let m=1;while(m){m=0;for(let y=0;y<H;y++){if(!rD[y])continue;rD[y]=0;const b=y*W;let u=0;for(let x=0;x<W;x++){const v=g[b+x];LB[x]=v;if(!v)u++}
if(!u){if(!ck(LB,W,R[y]))return-1;continue}
if(++bg.w>bg.l)return 0;if(!sl(LB,W,R[y],rP[y],rS[y],LO))return-1;for(let x=0;x<W;x++)if(LO[x]!==LB[x]){g[b+x]=LO[x];cD[x]=1;m=1}}
for(let x=0;x<W;x++){if(!cD[x])continue;cD[x]=0;let u=0;for(let y=0;y<H;y++){const v=g[y*W+x];LB[y]=v;if(!v)u++}
if(!u){if(!ck(LB,H,C[x]))return-1;continue}
if(++bg.w>bg.l)return 0;if(!sl(LB,H,C[x],cP[x],cS[x],LO))return-1;for(let y=0;y<H;y++)if(LO[y]!==LB[y]){g[y*W+x]=LO[y];rD[y]=1;m=1}}}
for(let i=0;i<g.length;i++)if(!g[i])return 0;return vf(p,g)?1:-1;};const bl=(L,ty,wF,wE,oP)=>{const M=ty.length;if(!M){for(let i=0;i<L;i++){if(wE[i]===0)return 0;oP[i]=0}return 1}
AL.fill(0,0,(L+1)*M);AL[0]=SC[0]=1;A0[0]=A1[0]=0;for(let i=0;i<L;i++){const wf=wF[i],we=wE[i],co=i*M,no=(i+1)*M,lo=A0[i],hi=A1[i];let n0=M,n1=-1,sm=0;for(let s=lo;s<=hi;s++){const a=AL[co+s];if(!a)continue;if(!ty[s]){if(we>0){const v=a*we;AL[no+s]+=v;sm+=v;if(s<n0)n0=s;if(s>n1)n1=s}
if(s+1<M&&wf>0){const v=a*wf;AL[no+s+1]+=v;sm+=v;if(s+1<n0)n0=s+1;if(s+1>n1)n1=s+1}}else if(s+1<M){const w=ty[s+1]===1?wf:we;if(w>0){const v=a*w;AL[no+s+1]+=v;sm+=v;if(s+1<n0)n0=s+1;if(s+1>n1)n1=s+1}}}
if(!sm)return 0;const iv=1/sm;SC[i+1]=iv;A0[i+1]=n0;A1[i+1]=n1;for(let s=n0;s<=n1;s++)AL[no+s]*=iv;}
if(!AL[L*M+M-1]&&!AL[L*M+M-2])return 0;BC.fill(0,0,M);BC[M-1]=BC[M-2]=1;for(let i=L-1;i>=0;i--){const wf=wF[i],we=wE[i],co=i*M,sc=SC[i+1],lo=A0[i],hi=A1[i];let mf=0,me=0;for(let s=lo;s<=hi;s++){const a=AL[co+s];let bv=0;if(!ty[s]){const b0=BC[s];if(we>0&&b0>0){const t=we*b0;bv+=t;if(a>0)me+=a*t}
if(s+1<M){const b1=BC[s+1];if(wf>0&&b1>0){const t=wf*b1;bv+=t;if(a>0)mf+=a*t}}}else if(s+1<M){const b1=BC[s+1];if(b1>0){if(ty[s+1]===1){if(wf>0){const t=wf*b1;bv+=t;if(a>0)mf+=a*t}}else if(we>0){const t=we*b1;bv+=t;if(a>0)me+=a*t}}}
BP[s]=bv*sc;}
const tt=mf+me;if(tt<=0)return 0;oP[i]=mf/tt;for(let s=0;s<lo;s++)BP[s]=0;for(let s=hi+1;s<M;s++)BP[s]=0;const tm=BC;BC=BP;BP=tm;}
return 1;};const ex=(p,sg,be,mw)=>{const{W,H}=p,N=W*H,bg={w:0,l:mw},rD=new U8(H),cD=new U8(W),t1=new I8(N),t2=new I8(N);const fp=g=>{let ch=1;while(ch&&bg.w<bg.l){ch=0;for(let i=0;i<N;i++){if(g[i])continue;if(bg.w>=bg.l)return 0;const cy=(i/W)|0,cx=i%W,vw=be&&be[i]>=.5?2:1,vs=vw===1?2:1;t1.set(g);t1[i]=vw;rD.fill(0);cD.fill(0);rD[cy]=cD[cx]=1;const s1=pr(p,t1,rD,cD,bg);if(s1===1){g.set(t1);return 1}
if(s1===-1){g[i]=vs;rD.fill(0);cD.fill(0);rD[cy]=cD[cx]=1;const sf=pr(p,g,rD,cD,bg);if(sf)return sf;ch=1;continue}
if(bg.w>=bg.l)return 0;t2.set(g);t2[i]=vs;rD.fill(0);cD.fill(0);rD[cy]=cD[cx]=1;const s2=pr(p,t2,rD,cD,bg);if(s2===1){g.set(t2);return 1}
if(s2===-1){g.set(t1);ch=1;continue}
let cm=0;for(let k=0;k<N;k++)if(!g[k]&&t1[k]&&t1[k]===t2[k]){g[k]=t1[k];cm++}
if(cm){rD.fill(1);cD.fill(1);const sc=pr(p,g,rD,cD,bg);if(sc)return sc;ch=1}}}
for(let i=0;i<N;i++)if(!g[i])return 0;return vf(p,g)?1:-1;};const df=(gr,dp)=>{if(bg.w>=bg.l)return null;const g=gr.slice();if(dp<=2){const st=fp(g);if(st===1)return g;if(st===-1||bg.w>=bg.l)return null}
let lu=1e9,bc=-1,bf=-1;for(let ax=0;ax<2;ax++){const O=ax?W:H,I=ax?H:W;for(let a=0;a<O;a++){let n=0,cb=-1,cf=-1;for(let b=0;b<I;b++){const x=ax?b*W+a:a*W+b;if(!g[x]){n++;const c=be?AB(be[x]-.5):0;if(c>cf){cf=c;cb=x}}}
if(n&&(n<lu||(n===lu&&cf>bf))){lu=n;bc=cb;bf=cf}}}
if(bc<0)return vf(p,g)?g:null;const v1=be&&be[bc]<.5?2:1,v2=v1===1?2:1,cy=(bc/W)|0,cx=bc%W;for(const v of[v1,v2]){if(bg.w>=bg.l)return null;const ng=g.slice();ng[bc]=v;rD.fill(0);cD.fill(0);rD[cy]=cD[cx]=1;const st=pr(p,ng,rD,cD,bg);if(st===1)return ng;if(!st){const r=df(ng,dp+1);if(r)return r}}
return null;};return{sol:df(sg,0),ok:bg.w<bg.l};};const sv=p=>{const{W,H,rT,cT}=p,N=W*H,g0=new I8(N),rD=new U8(H).fill(1),cD=new U8(W).fill(1);if(pr(p,g0,rD,cD,{w:0,l:1e5})===1)return g0;let u0=0;for(let i=0;i<N;i++)if(!g0[i])u0++;if(u0<=160){const r=ex(p,g0,null,12e4);if(r.sol)return r.sol}
const lR=new F6(N),lC=new F6(N),be=new F6(N),md=W>H?W:H,wF=new F6(md),wE=new F6(md),oP=new F6(md),cg=new I8(N),EP=1e-12;const im=sd=>{be.fill(.5);if(!sd){lR.fill(0);lC.fill(0);return}
let s=(IM(sd,2654435761)^N)>>>0;for(let i=0;i<N;i++){s^=s<<13;s^=s>>>17;s^=s<<5;const e=((s>>>0)/4294967296-.5)*.24;lR[i]=e;lC[i]=-e}};const ua=(cg0,ax,da,ml,at,rn)=>{const O=ax?W:H,I=ax?H:W,ta=ax?cT:rT,iL=ax?lR:lC,oL=ax?lC:lR;let md0=0;for(let a=0;a<O;a++){let hu=0;for(let b=0;b<I;b++){const x=ax?b*W+a:a*W+b,g=cg0[x];if(g===1){wF[b]=1;wE[b]=0}else if(g===2){wF[b]=0;wE[b]=1}else{hu=1;let l=iL[x];if(rn>0){const bv=be[x],bc=bv<1e-6?1e-6:bv>1-1e-6?1-1e-6:bv;l+=rn*LG(bc/(1-bc));if(l>ml)l=ml;else if(l<-ml)l=-ml}
const pi=1/(1+EX(-l));wF[b]=pi;wE[b]=1-pi;}}
if(!hu)continue;if(!bl(I,ta[a],wF,wE,oP))return-1;for(let b=0;b<I;b++){const x=ax?b*W+a:a*W+b;if(ax)be[x]=oP[b];if(cg0[x])continue;const po=oP[b]<EP?EP:oP[b]>1-EP?1-EP:oP[b],pi=wF[b]<EP?EP:wF[b]>1-EP?1-EP:wF[b];let et=(LG(po/(1-po))-LG(pi/(1-pi)))*at;if(et>ml)et=ml;else if(et<-ml)et=-ml;const ol=oL[x],nw=ol*da+et*(1-da),d=nw>ol?nw-ol:ol-nw;if(d>md0)md0=d;oL[x]=nw;}}
return md0;};const rb=(cg0,it,da,ml,at,rn,bg)=>{for(let t=0;t<it;t++){if(bg.w>=bg.l)break;bg.w++;const rN=rn>0?rn*((t+1)/it):0,d0=ua(cg0,0,da,ml,at,rN);if(d0<0)return-1;const d1=ua(cg0,1,da,ml,at,rN);if(d1<0)return-1;const md0=d0>d1?d0:d1;if((t&7)===7||md0<1e-3){for(let i=0;i<N;i++)cg[i]=cg0[i]||((be[i]>=.5)?1:2);if(vf(p,cg))return 1;if(md0<1e-4)break;}}
return 0;};const ca=cg0=>{const ls=[];for(let i=0;i<N;i++){if(cg0[i])continue;const r=lR[i],c=lC[i],v=r+c>=0?1:2,ag=v===1?(r<c?r:c):(-r<-c?-r:-c);ls.push({i,a:ag,s:AB(r+c),v});}
ls.sort((a,b)=>b.a-a.a||b.s-a.s);return ls;};let bp=g0,bu=u0;const tf=bg0=>{const cs=ca(bg0);if(!cs.length)return vf(p,bg0)?bg0:null;for(const fr of[.85,.72,.58,.44]){const tg=FL(cs.length*fr);let km=0;while(km<tg&&cs[km].a>1.2)km++;if(!km)continue;const tr=bg0.slice();for(let k=0;k<km;k++)tr[cs[k].i]=cs[k].v;rD.fill(1);cD.fill(1);const st=pr(p,tr,rD,cD,{w:0,l:6e4});if(st===1)return tr;if(st===-1)continue;let ru=0;for(let i=0;i<N;i++)if(!tr[i])ru++;if(ru<bu){bu=ru;bp=tr.slice()}
if(ru<=650){const r=ex(p,tr,be,9e4);if(r.sol)return r.sol}}
return null;};const ms=W>H?W:H,bb={w:0,l:ms<=35?400:ms<=55?900:1550};for(const[da,cl,rn,it,sd]of[[.5,8,0,120,0],[.72,6,0,160,0],[.65,6,.12,160,1]]){if(bb.w>=bb.l)break;im(sd);const r=rb(g0,it,da,cl,1,rn,bb);if(r===1)return cg.slice();if(r===-1)continue;const s=tf(g0);if(s)return s;}
for(const[at,th,fr,sd]of[[.85,2.4,.3,0],[.8,2.2,.28,0]]){if(bb.w>=bb.l)break;let cu=g0.slice();for(let sp=0;sp<3&&bb.w<bb.l;sp++){im(sp?sd+sp*7:sd);const r1=rb(cu,150,.5,8,at,0,bb);if(r1===1)return cg.slice();if(r1===-1)break;const ls=ca(cu);if(!ls.length)break;const lk=MX(1,FL(ls.length*fr));let ka=0;while(ka<lk&&ls[ka].a>th)ka++;if(!ka)while(ka<MN(lk,40)&&ls[ka].a>1.2)ka++;if(!ka)break;let bt0=ka,an=0;while(bt0>=1){const nx=cu.slice();for(let k=0;k<bt0;k++)nx[ls[k].i]=ls[k].v;rD.fill(1);cD.fill(1);const st=pr(p,nx,rD,cD,{w:0,l:6e4});if(st===1)return nx;if(!st){cu=nx;an=1;break}
bt0>>=1;}
if(!an)break;let ru=0;for(let i=0;i<N;i++)if(!cu[i])ru++;if(ru<bu){bu=ru;bp=cu.slice()}
if(ru<=550){const r=ex(p,cu,be,9e4);if(r.sol)return r.sol;if(r.ok)break}
im(0);const r2=rb(cu,120,.55,8,1,0,bb);if(r2===1)return cg.slice();if(r2===-1)break;const s=tf(cu);if(s)return s;}}
return bp;};const fm=(p,g)=>{const{W,H}=p,o=new Array(H);for(let y=0;y<H;y++){const b=y*W;let r='';for(let x=0;x<W;x++)r+=g[b+x]===1?'#':'.';o[y]=r}return o.join('\n')+'\n'};const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';for(const id of RD(IN).sort()){const p=rp(RF(JN(IN,id,'puzzle.txt'),'utf8')),g=sv(p);MK(JN(OU,id),{recursive:true});WF(JN(OU,id,'solution.txt'),fm(p,g))}
