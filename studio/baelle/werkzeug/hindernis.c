// Ball im Weg (Film 520): viele Bälle wollen durch ein enges Loch. Liegt ein großer fester Ball kurz davor, bleibt seltener alles stecken (bekannt aus der Forschung: Zuriguel u. a. 2011).
// hindernis AUSGABE|- N MU SAAT LOCH RADIUS HOEHE STAU [TMAX] – RADIUS 0 = ohne; Kasten 480 breit, Loch in der Mitte des Bodens, y nach oben. Ausgabe int16 x*20,y*20 je Bild (60/s), dazu .r
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define MAXN 800
static double x[MAXN],y[MAXN],vx[MAXN],vy[MAXN],w[MAXN],r[MAXN],m[MAXN],I[MAXN],fx[MAXN],fy[MAXN],tq[MAXN],sh[MAXN][24]; static int nn[MAXN],nb[MAXN][24],N;
static unsigned long long s; static double rnd(){ s^=s<<13; s^=s>>7; s^=s<<17; return (s%1000000007ULL)/1000000007.0; }
static double W=240,G=2600,KN=5e5,GAM=.30,MU,LO,NEIG=.55; typedef struct{double ax,ay,bx,by;} Seg; static Seg S[8]; static double wsh[MAXN][12];
static void liste(){ static int al[MAXN][24]; static double as[MAXN][24]; static int an[MAXN]; for(int i=0;i<N;i++){ an[i]=nn[i]; memcpy(al[i],nb[i],sizeof nb[i]); memcpy(as[i],sh[i],sizeof sh[i]); nn[i]=0; } for(int i=0;i<N;i++) for(int j=0;j<i;j++){ double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j]+7; if(dx*dx+dy*dy<R*R&&nn[i]<24){ int k=nn[i]++; nb[i][k]=j; sh[i][k]=0; for(int q=0;q<an[i];q++) if(al[i][q]==j) sh[i][k]=as[i][q]; } } }
int main(int c,char**v){ N=atoi(v[2]); MU=atof(v[3]); s=strtoull(v[4],0,10)*2654435761ULL+99991; LO=atof(v[5]); double RO=atof(v[6]),HO=atof(v[7]),STAU=atof(v[8]),TM=c>9?atof(v[9]):40; if(getenv("NEIG")) NEIG=atof(getenv("NEIG")); double rk=getenv("RK")?atof(getenv("RK")):12;
 double g=LO/2,h=NEIG*(W-g); int nS=0; for(int q=-1;q<=1;q+=2){ S[nS++]=(Seg){q*g,0,q*W,h}; S[nS++]=(Seg){q*W,h,q*W,4000}; S[nS++]=(Seg){q*g,0,q*g,-14}; } S[nS++]=(Seg){-g,0,g,0};
 double px=-W+rk+2,py=(RO>0?HO+RO:0)+h*.9+rk+4; if(getenv("Y0")) py=atof(getenv("Y0")); for(int k=0;k<N;k++){ r[k]=rk*(.92+.16*rnd()); if(px>W-rk*1.1){px=-W+rk*1.1+rk*rnd();py+=rk*2.2;} x[k]=px;y[k]=py+rnd()*2; vx[k]=60*(rnd()-.5); px+=rk*2.2; m[k]=r[k]*r[k]/196; I[k]=.5*m[k]*r[k]*r[k]; }
 double dt=1/8000.0,t=-1.4,tl=0; int raus=0,fb=0; int zu=1; FILE*o=v[1][0]=='-'?0:fopen(v[1],"wb"); static double lx[MAXN],ly[MAXN]; liste(); memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y); long st=0; short aus[2*MAXN]; int stau=0;
 while(t<TM){ if(t>=0&&zu) zu=0;
  if(!zu&&st%100==0){ int u=0; for(int i=0;i<N;i++) if(y[i]<-6) u++; if(u>raus){raus=u;tl=t;} if(raus==N) { if(t-tl>1.0) break; } else if(t-tl>STAU){ stau=1; break; } }
  if(st%6==0){ double mx=0; for(int i=0;i<N;i++){ double d=(x[i]-lx[i])*(x[i]-lx[i])+(y[i]-ly[i])*(y[i]-ly[i]); if(y[i]>-60&&d>mx)mx=d; } if(mx>9){ liste(); memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y);} }
  for(int i=0;i<N;i++){ fx[i]=0; fy[i]=-m[i]*G; tq[i]=0; }
  for(int i=0;i<N;i++){ if(y[i]<-60) continue; for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j],d2=dx*dx+dy*dy; if(d2>=R*R){sh[i][q]=0;continue;} double d=sqrt(d2),nx=dx/d,ny=dy/d,tx=-ny,ty=nx,me=m[i]*m[j]/(m[i]+m[j]),vn=(vx[i]-vx[j])*nx+(vy[i]-vy[j])*ny,vt=(vx[i]-vx[j])*tx+(vy[i]-vy[j])*ty-w[i]*r[i]-w[j]*r[j],cc=2*GAM*sqrt(KN*me),f=KN*(R-d)-cc*vn; if(f<0)f=0; sh[i][q]+=vt*dt; double ft=-.6*KN*sh[i][q]-cc*.5*vt,mx=MU*f; if(fabs(ft)>mx){ ft=ft>0?mx:-mx; sh[i][q]=-ft/(.6*KN);} double Fx=f*nx+ft*tx,Fy=f*ny+ft*ty; fx[i]+=Fx;fy[i]+=Fy;fx[j]-=Fx;fy[j]-=Fy; tq[i]-=ft*r[i]; tq[j]-=ft*r[j]; } }
  for(int i=0;i<N;i++) { if(y[i]<-60) continue; for(int q=0;q<nS+(RO>0);q++){ if(q==nS-1&&!zu) continue; double dx,dy,rr=r[i]; if(q<nS){ Seg*e=&S[q]; double ex=e->bx-e->ax,ey=e->by-e->ay,u=((x[i]-e->ax)*ex+(y[i]-e->ay)*ey)/(ex*ex+ey*ey); u=u<0?0:u>1?1:u; dx=x[i]-e->ax-u*ex;dy=y[i]-e->ay-u*ey; } else { dx=x[i]; dy=y[i]-HO; rr+=RO; } double d2=dx*dx+dy*dy; if(d2>=rr*rr){wsh[i][q]=0;continue;} double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,tx=-ny,ty=nx,vn=vx[i]*nx+vy[i]*ny,vt=vx[i]*tx+vy[i]*ty-w[i]*r[i],cc=2*GAM*sqrt(KN*m[i]*.5),f=KN*(rr-d)-cc*vn; if(f<0)f=0; wsh[i][q]+=vt*dt; double ft=-.6*KN*wsh[i][q]-cc*.5*vt,mx=MU*f; if(fabs(ft)>mx){ft=ft>0?mx:-mx; wsh[i][q]=-ft/(.6*KN);} fx[i]+=f*nx+ft*tx; fy[i]+=f*ny+ft*ty; tq[i]-=ft*r[i]; } }
  for(int i=0;i<N;i++){ if(y[i]<-1400) continue; vx[i]+=fx[i]/m[i]*dt; vy[i]+=fy[i]/m[i]*dt; w[i]+=tq[i]/I[i]*dt; x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; }
  if(o&&t>=fb/60.0){ for(int i=0;i<N;i++){ double q=y[i]*20; aus[2*i]=(short)(x[i]*20); aus[2*i+1]=(short)(q<-32000?-32000:q>32000?32000:q);} fwrite(aus,2,2*N,o); fb++; }
  t+=dt; st++; }
 printf("%s %s %d/%d %.2f\n",v[4],stau?"STAU":raus==N?"leer":"zeit",raus,N,tl); if(o){ fclose(o); char p[300]; snprintf(p,300,"%s.r",v[1]); o=fopen(p,"wb"); for(int i=0;i<N;i++){float f=r[i];fwrite(&f,4,1,o);} fclose(o);} return 0; }
