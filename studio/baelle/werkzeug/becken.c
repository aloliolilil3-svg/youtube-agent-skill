// becken.c – echtes Wasser für Film 464 (figur/becken.js): Position-Based Fluids (Macklin/Müller 2013) in 2D plus runde Bälle.
// Kräfte wirken in beide Richtungen: Der Ball verdrängt Wasser, das Wasser bremst und trägt den Ball. Nichts ist gelenkt.
// gcc -O3 -march=native -ffast-math becken.c -o becken -lm ; ./becken AUS.bin AUS.json SEKUNDEN DICHTE t,x,r [y,vy]   oder   … DICHTE viele ANZAHL r ab dauer
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define LX 160.f
#define RX 920.f
#define OY 1060.f
#define BY 1580.f
#define WT 16.f
#define SP 8.f
#define MAXN 9000
#define NN 48
static float X[MAXN],Y[MAXN],PX[MAXN],PY[MAXN],VX[MAXN],VY[MAXN],LA[MAXN],DX[MAXN],DY[MAXN]; static char weg[MAXN]; static int NXT[MAXN],NB[MAXN][NN],NZ[MAXN],N;
static float zf(void){ static unsigned s=77; s=s*1664525u+1013904223u; return (s>>8)/16777216.f; }
static void wand(int i,float x0,float y0){ float x=PX[i],y=PY[i],r=SP*.45f; if(y>OY&&y<BY+WT+r){ int inn=x0>LX&&x0<RX; if(inn){ if(x<LX+r)x=LX+r; if(x>RX-r)x=RX-r; if(y>BY-r)y=BY-r; } else if(x0>LX-WT&&x0<RX+WT&&y0<=OY){ y=OY-.5f; } else { if(x0<=LX-WT&&x>LX-WT-r)x=LX-WT-r; if(x0>=RX+WT&&x<RX+WT+r)x=RX+WT+r; } } PX[i]=x; PY[i]=y; }
#ifndef EPS
#define EPS .0002f
#define REL .8f
#define VIS .05f
#endif
#define MK 400
static float bt[MK],br[MK],bm[MK],x[MK],y[MK],vx[MK],vy[MK],px[MK],py[MK],x0[MK]; static int da[MK],nass[MK];
static void rand_(int k){ float r=br[k]; if(py[k]+r<=OY) return; if(x[k]>LX&&x[k]<RX){ if(py[k]>OY||r>300){ if(px[k]-r<LX)px[k]=LX+r; if(px[k]+r>RX)px[k]=RX-r; } else for(int e=0;e<2;e++){ float ex=e?RX+4:LX-4,dx=px[k]-ex,dy=py[k]-OY,d=hypotf(dx,dy); if(d<r&&d>0){ px[k]+=dx/d*(r-d); py[k]+=dy/d*(r-d); } } if(py[k]+r>BY)py[k]=BY-r; } else if(py[k]>OY&&py[k]<BY+WT){ if(x[k]<=LX&&px[k]+r>LX-WT)px[k]=LX-WT-r; if(x[k]>=RX&&px[k]-r<RX+WT)px[k]=RX+WT+r; } }
int main(int c,char**v){ float H=SP*2.3f,H2=H*H,ende=atof(v[3]),di=atof(v[4]),g=1500; int fps=60,sub=5,iter=4,K=0;
  if(!strcmp(v[5],"viele")){ int n=atoi(v[6]); float r=atof(v[7]),t0=atof(v[8]),dur=atof(v[9]); for(K=0;K<n;K++){ bt[K]=t0+dur*K/n; br[K]=r; int sp=(int)((RX-LX-240)/(2*r+8)); if(sp<1)sp=1; x0[K]=n>200?540+((K*5+(K/11)*3)%11-5)*(2*r+8)+(zf()-.5f)*6:LX+r+14+(RX-LX-2*r-28)*fmodf(.31f+K*.618034f,1); vy[K]=800; } } else { K=1; sscanf(v[5],"%f,%f,%f",bt,x0,br); if(c>6){ sscanf(v[6],"%f,%f",y,vy); da[0]=2; } }
  float tiefe=440; for(int j=0;j<(int)(tiefe/SP);j++) for(int i=0;i<(int)((RX-LX)/SP);i++){ X[N]=LX+(i+.5f)*SP+(zf()-.5f); Y[N]=BY-(j+.5f)*SP+(zf()-.5f); N++; }
  float RN=0; for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++){ float r2=(i*i+j*j)*SP*SP; if(r2<H2){ float a=1-r2/H2; RN+=a*a*a; } }
  int CB=1400/H+2,CH=3800/H+2; int*KO=malloc(sizeof(int)*CB*CH); float dt=1.f/fps/sub; FILE*f=fopen(v[1],"wb"),*js=fopen(v[2],"w"); int vor=150,F=ende*fps; short kopf[4]={N,F,K,0}; fwrite(kopf,2,4,f); fprintf(js,"{\"N\":%d,\"F\":%d,\"K\":%d,\"r\":%.1f,\"innen\":[",N,F,K,br[0]); char*tr=calloc(1,1<<18); int trn=0; short*P=malloc(4*(N+MK));
  for(int k=0;k<K;k++){ bm[k]=di*M_PI*br[k]*br[k]/(SP*SP); x[k]=x0[k]; if(!da[k]) y[k]=-br[k]; da[k]=0; }
  for(int q=-vor;q<F;q++){ float tf=(float)q/fps; for(int k=0;k<K;k++) if(!da[k]&&q>=0&&tf>=bt[k]) da[k]=1;
    for(int s=0;s<sub;s++){ for(int k=0;k<K;k++) if(da[k]){ vy[k]+=g*dt; px[k]=x[k]+vx[k]*dt; py[k]=y[k]+vy[k]*dt; }
      for(int i=0;i<N;i++) if(!weg[i]){ VY[i]+=g*dt; PX[i]=X[i]+VX[i]*dt; PY[i]=Y[i]+VY[i]*dt; wand(i,X[i],Y[i]); }
      for(int i=0;i<CB*CH;i++)KO[i]=-1;
#define CX(i) (int)fmaxf(0,fminf(CB-1,(PX[i]+160)/H))
#define CY(i) (int)fmaxf(0,fminf(CH-1,(PY[i]+1700)/H))
      for(int i=0;i<N;i++) if(!weg[i]){ int z=CX(i)+CB*CY(i); NXT[i]=KO[z]; KO[z]=i; }
      for(int i=0;i<N;i++) if(!weg[i]){ int cx=CX(i),cy=CY(i),k=0; for(int w=cy-1;w<=cy+1;w++) if(w>=0&&w<CH) for(int u=cx-1;u<=cx+1;u++) if(u>=0&&u<CB) for(int j=KO[u+CB*w];j>=0;j=NXT[j]) if(j!=i&&k<NN){ float dx=PX[i]-PX[j],dy=PY[i]-PY[j]; if(dx*dx+dy*dy<H2*1.1f) NB[i][k++]=j; } NZ[i]=k; }
      for(int it=0;it<iter;it++){
        for(int i=0;i<N;i++) if(!weg[i]){ float rho=1,gx=0,gy=0,su=0; for(int k=0;k<NZ[i];k++){ int j=NB[i][k]; float dx=PX[i]-PX[j],dy=PY[i]-PY[j],r2=dx*dx+dy*dy; if(r2>=H2)continue; float a=1-r2/H2,w=-6*a*a/H2; rho+=a*a*a; gx+=w*dx; gy+=w*dy; su+=w*w*r2; } float C=rho/RN-1,q2=(su+gx*gx+gy*gy)/(RN*RN); LA[i]=C>0?-C/(q2+EPS):0; }
        for(int i=0;i<N;i++) if(!weg[i]){ float ax=0,ay=0; for(int k=0;k<NZ[i];k++){ int j=NB[i][k]; float dx=PX[i]-PX[j],dy=PY[i]-PY[j],r2=dx*dx+dy*dy; if(r2>=H2)continue; float a=1-r2/H2,w=-6*a*a/H2*(LA[i]+LA[j])/RN; ax+=w*dx; ay+=w*dy; } float l=hypotf(ax,ay),mm=SP*.4f; if(l>mm){ ax*=mm/l; ay*=mm/l; } DX[i]=ax*REL; DY[i]=ay*REL; }
        for(int i=0;i<N;i++) if(!weg[i]){ PX[i]+=DX[i]; PY[i]+=DY[i]; for(int k=0;k<K;k++) if(da[k]){ float R=br[k]+SP*.45f,dy=PY[i]-py[k]; if(dy>R||dy<-R) continue; float dx=PX[i]-px[k],d2=dx*dx+dy*dy; if(d2<R*R&&d2>0){ float d=sqrtf(d2),u=R-d,mb=bm[k]/(bm[k]+1); PX[i]+=dx/d*u*mb; PY[i]+=dy/d*u*mb; px[k]-=dx/d*u*(1-mb); py[k]-=dy/d*u*(1-mb); if(!nass[k]&&dy>0&&Y[i]>OY){ nass[k]=1; trn+=sprintf(tr+trn,"%s[%.3f,%d,%.0f]",trn?",":"",tf+(float)s/sub/fps,k,hypotf(vx[k],vy[k])); } } } wand(i,X[i],Y[i]); }
        for(int a=0;a<K;a++) if(da[a]) for(int b=0;b<a;b++) if(da[b]){ float dx=px[a]-px[b],dy=py[a]-py[b],R=br[a]+br[b],d2=dx*dx+dy*dy; if(d2<R*R&&d2>0){ float d=sqrtf(d2),u=(R-d)/2; px[a]+=dx/d*u; py[a]+=dy/d*u; px[b]-=dx/d*u; py[b]-=dy/d*u; } }
        for(int k=0;k<K;k++) if(da[k]) rand_(k); }
      for(int i=0;i<N;i++) if(!weg[i]){ VX[i]=(PX[i]-X[i])/dt; VY[i]=(PY[i]-Y[i])/dt; }
      for(int i=0;i<N;i++) if(!weg[i]){ float ax=0,ay=0; for(int k=0;k<NZ[i];k++){ int j=NB[i][k]; float dx=PX[i]-PX[j],dy=PY[i]-PY[j],r2=dx*dx+dy*dy; if(r2>=H2)continue; float a=1-r2/H2,w=a*a*a/RN; ax+=(VX[j]-VX[i])*w; ay+=(VY[j]-VY[i])*w; } DX[i]=ax*VIS; DY[i]=ay*VIS; }
      float dd=q<-20?.985f:1; for(int i=0;i<N;i++) if(!weg[i]){ VX[i]=(VX[i]+DX[i])*dd; VY[i]=(VY[i]+DY[i])*dd; float w=hypotf(VX[i],VY[i]); if(w>4200){ VX[i]*=4200/w; VY[i]*=4200/w; } X[i]=PX[i]; Y[i]=PY[i]; if(Y[i]>2000) weg[i]=1; }
      for(int k=0;k<K;k++) if(da[k]){ float wx=(px[k]-x[k])/dt,wy=(py[k]-y[k])/dt; if(py[k]>=BY-br[k]-.01f&&vy[k]>60&&x[k]>LX&&x[k]<RX) wy=-.3f*vy[k]; float w=hypotf(wx,wy); if(w>4500){ wx*=4500/w; wy*=4500/w; } vx[k]=wx; vy[k]=wy; x[k]=px[k]; y[k]=py[k]; if(y[k]>2300) da[k]=0,bt[k]=1e9; } }
    if(q<0)continue; int inn=0; for(int i=0;i<N;i++){ if(weg[i]){ P[2*i]=0; P[2*i+1]=32000; continue; } P[2*i]=X[i]*8; P[2*i+1]=fmaxf(-3900,Y[i])*8; if(X[i]>LX&&X[i]<RX&&Y[i]>OY-4&&Y[i]<BY) inn++; } for(int k=0;k<K;k++){ P[2*(N+k)]=x[k]*8; P[2*(N+k)+1]=da[k]?fmaxf(-3900,y[k])*8:32000; } fwrite(P,2,2*(N+K),f); fprintf(js,"%s%.4f",q?",":"",(float)inn/N); }
  fprintf(js,"],\"treffer\":[%s]}",tr); fclose(js); fclose(f); return 0; }
