// Schüttelkiste (Film 482): echte Kugeln in 2D (weiche Kontakte, Reibung, Drehung). Eine große Kugel liegt unten,
// die Kiste wird im festen Takt geschüttelt. Niemand schiebt die große Kugel. Ausgabe: Positionen mit 60 Bildern/s.
// schuettel AUSGABE N RGROSS HUB TAKT DAUER MU SAAT [START] – sobald die große Kugel oben liegt, hört das Schütteln auf (danach noch 9 s)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define MAXN 3000
static double x[MAXN],y[MAXN],vx[MAXN],vy[MAXN],w[MAXN],a[MAXN],r[MAXN],m[MAXN],I[MAXN],fx[MAXN],fy[MAXN],tq[MAXN];
#define NC 24
static int nn[MAXN],nb[MAXN][64]; static double sh[MAXN][64]; 
static unsigned long long s; static double rnd(){ s^=s<<13; s^=s>>7; s^=s<<17; return (s%1000000007ULL)/1000000007.0; }
static const double W=800,H=1500,G=2600,KN=6e5,GAM=0.32; static double MU,HUB,TAKT,START,XB,YB,VB; static int N; static double AUS=1e9;
static void kiste(double t){ YB=0;VB=0; if(t<START||t>=AUS) return; double u=fmod(t-START,TAKT),D=0.20; if(u<D){ double p=2*M_PI/D; YB=HUB*0.5*(1-cos(p*u)); VB=HUB*0.5*p*sin(p*u);} }
static void liste(){ static int kopf[200][400]; static int nx[MAXN]; double c=44; memset(kopf,-1,sizeof kopf); static int alt[MAXN][64]; static double as[MAXN][64]; static int an[MAXN]; for(int i=0;i<N;i++){ an[i]=nn[i]; for(int k=0;k<nn[i];k++){alt[i][k]=nb[i][k]; as[i][k]=sh[i][k];} nn[i]=0; }
 for(int i=0;i<N;i++){ int cx=(int)((x[i]+400)/c),cy=(int)((y[i]+200)/c); if(cx<0)cx=0; if(cy<0)cy=0; if(cx>199)cx=199; if(cy>399)cy=399; nx[i]=kopf[cx][cy]; kopf[cx][cy]=i; }
 for(int i=0;i<N;i++){ double R=r[i]+24+8; if(r[i]>30){ for(int j=0;j<N;j++) if(j!=i&&r[j]<=30||(j<i&&r[j]>30)){ double d=hypot(x[i]-x[j],y[i]-y[j]); if(d<r[i]+r[j]+8&&nn[i]<64) nb[i][nn[i]++]=j; } continue; }
  int c0=(int)((x[i]-R+400)/c),c1=(int)((x[i]+R+400)/c),d0=(int)((y[i]-R+200)/c),d1=(int)((y[i]+R+200)/c); for(int p=c0;p<=c1;p++)for(int q=d0;q<=d1;q++){ if(p<0||q<0||p>199||q>399)continue; for(int j=kopf[p][q];j>=0;j=nx[j]) if(j<i&&r[j]<=30){ double d=hypot(x[i]-x[j],y[i]-y[j]); if(d<r[i]+r[j]+8&&nn[i]<64) nb[i][nn[i]++]=j; } } }
 for(int i=0;i<N;i++) for(int k=0;k<nn[i];k++){ sh[i][k]=0; for(int q=0;q<an[i];q++) if(alt[i][q]==nb[i][k]) sh[i][k]=as[i][q]; } }
static double wsh[MAXN][3];
static void wand(int i,int k,double nx,double ny,double d,double vbx,double vby,double dt){ if(d<=0){wsh[i][k]=0;return;} double rvx=vx[i]-vbx,rvy=vy[i]-vby,vn=rvx*nx+rvy*ny,tx=-ny,ty=nx,vt=rvx*tx+rvy*ty-w[i]*r[i]; double c=2*GAM*sqrt(KN*m[i]*0.5); double f=KN*d-c*vn; if(f<0)f=0; wsh[i][k]+=vt*dt; double ft=-0.6*KN*wsh[i][k]-c*0.5*vt,mx=MU*f; if(fabs(ft)>mx){ ft=ft>0?mx:-mx; wsh[i][k]=-ft/(0.6*KN);} fx[i]+=f*nx+ft*tx; fy[i]+=f*ny+ft*ty; tq[i]-=ft*r[i]; }
int main(int c,char**v){ N=atoi(v[2]); double RG=atof(v[3]); HUB=atof(v[4]); TAKT=atof(v[5]); double DAU=atof(v[6]); MU=atof(v[7]); s=strtoull(v[8],0,10)*2654435761ULL+99991; START=c>9?atof(v[9]):1.0;
 x[0]=W/2; y[0]=RG; r[0]=RG; int k=1; double yy=20,xx=20; for(;k<N;k++){ r[k]=14.5+5*rnd(); for(;;){ xx+=42; if(xx>W-22){xx=22+6*rnd(); yy+=41;} if(hypot(xx-x[0],yy-y[0])>RG+24) break; } x[k]=xx+2*rnd(); y[k]=yy; }
 for(int i=0;i<N;i++){ m[i]=r[i]*r[i]/289.0; I[i]=0.5*m[i]*r[i]*r[i]; }
 double dt=1/9600.0, T0=-3.0; long st=0; FILE*o=fopen(v[1],"wb"); double t=T0; int F=(int)(DAU*60+.5),fb=0; liste(); double ob=-1; static double lx[MAXN],ly[MAXN]; memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y);
 float *aus=malloc(sizeof(float)*3*N);
 long letzt=-1; while(fb<F){ if(t>START&&AUS>1e8){ long n=(long)((t-START)/TAKT); if(n!=letzt){ letzt=n; double tp=0; for(int i=1;i<N;i++) if(fabs(x[i]-x[0])<200&&y[i]>tp) tp=y[i]; if(y[0]+0.35*RG>tp){ AUS=t; F=(int)((t+9)*60); fprintf(stderr,"DRAUSSEN nach %ld Mal, t=%.3f ",n,t);} } } kiste(t); if(st%8==0){ double mxd=0; for(int i=0;i<N;i++){ double d=hypot(x[i]-lx[i],y[i]-ly[i]); if(d>mxd)mxd=d; } if(mxd>3.5){ liste(); memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y);} }
  for(int i=0;i<N;i++){ fx[i]=0; fy[i]=-m[i]*G; tq[i]=0; }
  for(int i=0;i<N;i++) for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j],d2=dx*dx+dy*dy; if(d2>=R*R){sh[i][q]=0;continue;} double d=sqrt(d2),nx=dx/d,ny=dy/d,tx=-ny,ty=nx,me=m[i]*m[j]/(m[i]+m[j]); double vn=(vx[i]-vx[j])*nx+(vy[i]-vy[j])*ny,vt=(vx[i]-vx[j])*tx+(vy[i]-vy[j])*ty-w[i]*r[i]-w[j]*r[j]; double cc=2*GAM*sqrt(KN*me); double f=KN*(R-d)-cc*vn; if(f<0)f=0; sh[i][q]+=vt*dt; double ft=-0.6*KN*sh[i][q]-cc*0.5*vt,mx=MU*f; if(fabs(ft)>mx){ ft=ft>0?mx:-mx; sh[i][q]=-ft/(0.6*KN);} double Fx=f*nx+ft*tx,Fy=f*ny+ft*ty; fx[i]+=Fx;fy[i]+=Fy;fx[j]-=Fx;fy[j]-=Fy; tq[i]-=ft*r[i]; tq[j]-=ft*r[j]; }
  for(int i=0;i<N;i++){ wand(i,0,0,1,r[i]-(y[i]-YB),0,VB,dt); wand(i,1,1,0,r[i]-x[i],0,VB,dt); wand(i,2,-1,0,r[i]-(W-x[i]),0,VB,dt); }
  for(int i=0;i<N;i++){ vx[i]+=fx[i]/m[i]*dt; vy[i]+=fy[i]/m[i]*dt; w[i]+=tq[i]/I[i]*dt; x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; a[i]+=w[i]*dt; }
  t+=dt; st++; if(t>=fb/60.0){ float yb=YB; fwrite(&yb,4,1,o); for(int i=0;i<N;i++){ aus[3*i]=x[i];aus[3*i+1]=y[i];aus[3*i+2]=a[i]; } fwrite(aus,4,3*N,o); if(fb%120==0){ double top=0; for(int i=1;i<N;i++) if(fabs(x[i]-x[0])<160&&y[i]>top) top=y[i]; fprintf(stderr,"%.0f:%.0f/%.0f ",fb/60.0,y[0],top);} fb++; } }
 fprintf(stderr,"\n"); fclose(o); o=fopen("radien.bin","wb"); for(int i=0;i<N;i++){float f=r[i];fwrite(&f,4,1,o);} fclose(o); return 0; }
