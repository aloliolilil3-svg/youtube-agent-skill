// Verdoppeln (Film 492): Ein Ball im Glas. Alle 3 Sekunden fährt ein Lichtstrahl von oben nach unten, jeder Ball, den er trifft, wird zu zwei. Echte 2D-Physik (Stöße mit Rückprall, Stapeln), nichts wird gelenkt; beim Teilen springen die Hälften auseinander.
// doppelt AUSGABE SAAT RADIUS RAND_Y ZAHL_STRAHLEN SEKUNDEN – je Bild (60/s): int16 n, Strahl-y; dann je Ball x*16, y*16, r*16. Datei .e: Ereignisse (Zeit x Stärke Art), Art 0 = Glas, 1 = Ball
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define M 2400
static double x[M],y[M],vx[M],vy[M],r[M],ziel[M]; static int N,mark[M],weg[M]; static unsigned long long s; static double rnd(){ s^=s<<13; s^=s>>7; s^=s<<17; return (s%1000000007ULL)/1000000007.0; }
static const double G=2400,L=62,R=1018,B=1800; static double O; static int kopf[80][160],nx[M]; static int pa[M*8],pb[M*8],np; static double vn0[M*8],kx[M*8],ky[M*8];
int main(int c,char**v){ s=strtoull(v[2],0,10)*2654435761ULL+99991; double RR=atof(v[3]); O=atof(v[4]); int NS=atoi(v[5]); double TE=atof(v[6]); FILE*o=fopen(v[1],"wb"); char p[300]; snprintf(p,300,"%s.e",v[1]); FILE*e=fopen(p,"w"); const int U=20; double dt=1/60.0/U; N=1; x[0]=300;y[0]=760;vx[0]=430;vy[0]=-500;r[0]=ziel[0]=RR;mark[0]=-1; int F=TE*60; short*aus=malloc(M*6+8);
 for(int f=0;f<F;f++){ double t=f/60.0; { aus[0]=N; int k=floor((t-.4)/3); double u=(t-.4-3*k)/.9; aus[1]=(k>=0&&k<NS&&u<1)?(short)(O-60+(B+20-O+60)*u):-1; for(int i=0;i<N;i++){ aus[2+3*i]=(short)lrint(x[i]*16); aus[3+3*i]=(short)lrint(fmax(-1900,fmin(2040,y[i]))*16); aus[4+3*i]=(short)lrint(r[i]*16);} fwrite(aus,2,2+3*N,o); }
  for(int q=0;q<U;q++){ t=f/60.0+q*dt; int k=floor((t-.4)/3); double u=(t-.4-3*k)/.9;
   if(k>=0&&k<NS&&u<1){ double yb=O-60+(B+20-O+60)*u; int n0=N; for(int i=0;i<n0;i++) if(mark[i]<k&&!weg[i]&&(y[i]<yb||u>.985)&&N<M){ int j=N++; double w=(rnd()-.5)*.8,d=RR*.7; mark[i]=mark[j]=k; ziel[j]=RR; r[i]=r[j]=RR*.7; double X=x[i],Y=y[i]; x[i]=X-d*cos(w);y[i]=Y-d*sin(w);x[j]=X+d*cos(w);y[j]=Y+d*sin(w); for(int h=0;h<2;h++){int a=h?j:i; if(x[a]<L+r[a]&&X>L)x[a]=L+r[a]; if(x[a]>R-r[a]&&X<R)x[a]=R-r[a];} double pop=n0<=2?1050:n0<=16?1250:n0<=64?1300:n0<=128?1000:n0<=256?600:0; pop*=.8+.35*rnd(); double sp=n0<=64?150+190*rnd():90*rnd(); double wx=vx[i]*.7,wy=vy[i]*.25; vx[i]=wx-sp;vx[j]=wx+sp;vy[i]=wy-pop;vy[j]=wy-pop*(.75+.4*rnd()); } }
   for(int i=0;i<N;i++) if(!weg[i]){ if(r[i]<ziel[i]) r[i]=fmin(ziel[i],r[i]+RR*.3*dt/.4); vy[i]+=G*dt; if(y[i]>2000) weg[i]=1; }
   memset(kopf,-1,sizeof kopf); double Z=2*RR+1; for(int i=0;i<N;i++) if(!weg[i]){ int a=fmax(0,fmin(79,(x[i]+40)/Z)),b=fmax(0,fmin(159,(y[i]+2600)/Z)); nx[i]=kopf[a][b]; kopf[a][b]=i; }
   np=0; for(int a=0;a<80;a++) for(int b=0;b<160;b++) for(int i=kopf[a][b];i>=0;i=nx[i]) for(int da=0;da<=1;da++) for(int db=-1;db<=1;db++){ if(!da&&db<0) continue; if(a+da>79||b+db<0||b+db>159) continue; for(int j=(da||db)?kopf[a+da][b+db]:nx[i];j>=0;j=nx[j]){ double dx=x[j]-x[i],dy=y[j]-y[i],D=r[i]+r[j],d2=dx*dx+dy*dy; if(d2<D*D&&np<M*8){ double d=sqrt(d2)+1e-9; pa[np]=i;pb[np]=j;kx[np]=dx/d;ky[np]=dy/d; vn0[np]=(vx[j]-vx[i])*kx[np]+(vy[j]-vy[i])*ky[np]; if(vn0[np]<-260) fprintf(e,"%.3f %.0f %.0f 1\n",t,x[i],-vn0[np]); np++; } } }
   for(int it=0;it<16;it++) for(int h=0;h<np;h++){ int i=pa[h],j=pb[h]; double q=(vx[j]-vx[i])*kx[h]+(vy[j]-vy[i])*ky[h],w=vn0[h]<-140?-.72*vn0[h]:0; if(q<w){ double J=(w-q)/2; vx[i]-=J*kx[h];vy[i]-=J*ky[h];vx[j]+=J*kx[h];vy[j]+=J*ky[h]; } if(it==0){ double T=((vx[j]-vx[i])*-ky[h]+(vy[j]-vy[i])*kx[h])*.03; vx[i]-=T*ky[h];vy[i]+=T*kx[h];vx[j]+=T*ky[h];vy[j]-=T*kx[h]; } }
   for(int i=0;i<N;i++){ x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; }
   for(int it=0;it<3;it++) for(int h=0;h<np;h++){ int i=pa[h],j=pb[h]; double dx=x[j]-x[i],dy=y[j]-y[i],d=sqrt(dx*dx+dy*dy)+1e-9,D=r[i]+r[j]-.2; if(d<D){ double q=.45*(D-d)/d; x[i]-=dx*q*.5;y[i]-=dy*q*.5;x[j]+=dx*q*.5;y[j]+=dy*q*.5; } }
   for(int i=0;i<N;i++) if(!weg[i]){ double ri=r[i]; 
#define STOSS(vq,vor) { double V=vq*(vor); if(V<0){ if(V<-160){ fprintf(e,"%.3f %.0f %.0f 0\n",t,x[i],-V); vq=-vq*.86; } else vq=0; } }
     int in=x[i]>L-3&&x[i]<R+3; if(y[i]>O){ if(in){ if(x[i]<L+ri){x[i]=L+ri;STOSS(vx[i],1)} if(x[i]>R-ri){x[i]=R-ri;STOSS(vx[i],-1)} } else { if(x[i]<=L&&x[i]>L-6-ri){x[i]=L-6-ri; if(vx[i]>0)vx[i]*=-.4;} if(x[i]>=R&&x[i]<R+6+ri){x[i]=R+6+ri; if(vx[i]<0)vx[i]*=-.4;} } }
     else for(int h=0;h<2;h++){ double ex=h?R+3:L-3,dx=x[i]-ex,dy=y[i]-O,d2=dx*dx+dy*dy; if(d2<ri*ri){ double d=sqrt(d2)+1e-9,a=dx/d,b=dy/d; x[i]=ex+a*ri;y[i]=O+b*ri; double q=vx[i]*a+vy[i]*b; if(q<0){vx[i]-=1.3*q*a;vy[i]-=1.3*q*b;} } }
     if(in&&y[i]>B-ri&&y[i]<B+60){ y[i]=B-ri; STOSS(vy[i],-1) vx[i]*=.9997; }
     if(x[i]<ri-4){x[i]=ri-4;if(vx[i]<0)vx[i]*=-.5;} if(x[i]>1084-ri){x[i]=1084-ri;if(vx[i]>0)vx[i]*=-.5;} double V=hypot(vx[i],vy[i]); if(V>3200){vx[i]*=3200/V;vy[i]*=3200/V;} } }
  if(f%60==0){ double h=9999,V=0; int raus=0; for(int i=0;i<N;i++){ if(y[i]>1810||x[i]<L||x[i]>R)raus++; else if(y[i]<h)h=y[i]; V+=hypot(vx[i],vy[i]); } fprintf(stderr,"%d:%d h%.0f v%.0f raus%d | ",f/60,N,h,V/N,raus); } }
 fprintf(stderr,"Gold %.0f %.0f\n",x[0],y[0]); return 0; }
