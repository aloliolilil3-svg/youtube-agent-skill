// Sanduhr voller Bälle (Film 484): echte Kugeln in 2D (weiche Kontakte, Reibung, Drehung), die Uhr dreht sich um 180 Grad, das Loch wird jede Runde kleiner. Bleibt es stecken, klopft jemand seitlich dagegen (HUB Pixel, nach STAU Sekunden Stillstand).
// sanduhr AUSGABE N MU SAAT LOCH1 LOCH2 … (Loch-Breite in Pixeln) – eine Runde endet, wenn oben (fast) alles durch ist oder STAU s lang keiner fällt
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define MAXN 1200
static double x[MAXN],y[MAXN],vx[MAXN],vy[MAXN],w[MAXN],a[MAXN],r[MAXN],m[MAXN],I[MAXN],fx[MAXN],fy[MAXN],tq[MAXN],sh[MAXN][24]; static int nn[MAXN],nb[MAXN][24],N;
static unsigned long long s; static double rnd(){ s^=s<<13; s^=s>>7; s^=s<<17; return (s%1000000007ULL)/1000000007.0; }
static const double W=330,HH=520,NEIG=0.95,G=2600,KN=5e5,GAM=0.30; static double MU,LO,HUB=5; static int zu;
typedef struct{double ax,ay,bx,by;} Seg; static Seg S[12]; static int nS; static double wsh[MAXN][12];
static void bau(){ double g=LO/2,h=NEIG*(W-g),t=9; nS=0; for(int v=-1;v<=1;v+=2){ S[nS++]=(Seg){v*g,t*0,v*W,h}; S[nS++]=(Seg){v*g,0,v*W,-h}; S[nS++]=(Seg){v*W,-HH,v*W,HH}; } S[nS++]=(Seg){-W,HH,W,HH}; S[nS++]=(Seg){-W,-HH,W,-HH}; S[nS++]=(Seg){-g,0,g,0}; }
static void liste(){ static int al[MAXN][24]; static double as[MAXN][24]; static int an[MAXN]; for(int i=0;i<N;i++){ an[i]=nn[i]; memcpy(al[i],nb[i],sizeof nb[i]); memcpy(as[i],sh[i],sizeof sh[i]); nn[i]=0; } for(int i=0;i<N;i++) for(int j=0;j<i;j++){ double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j]+7; if(dx*dx+dy*dy<R*R&&nn[i]<24){ int k=nn[i]++; nb[i][k]=j; sh[i][k]=0; for(int q=0;q<an[i];q++) if(al[i][q]==j) sh[i][k]=as[i][q]; } } }
int main(int c,char**v){ N=atoi(v[2]); MU=atof(v[3]); {char*e=getenv("HUB"); if(e) HUB=atof(e);} s=strtoull(v[4],0,10)*2654435761ULL+99991; int RU=c-5; double STAU=getenv("STAU")?atof(getenv("STAU")):1.7,DREH=1.15,RUHE=0.35; LO=atof(v[5]); bau(); int k=0; double px=-W+20,py=HH-20; for(;k<N;k++){ r[k]=13.2+1.8*rnd(); if(px>W-18){px=-W+18+8*rnd();py-=30.5;} x[k]=px+rnd();y[k]=py; px+=31; m[k]=r[k]*r[k]/196; I[k]=0.5*m[k]*r[k]*r[k]; }
 double dt=1/9000.0,t=-1.6,phase=0,win=0,om=0,al=0; int zust=1,runde=0,fb=0; double tz=0; zu=1; int unten=0,letzt=0; double tl=0; FILE*o=fopen(v[1],"wb"); static double lx[MAXN],ly[MAXN]; liste(); memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y); long st=0; int taps=0; double tapt=9,off=0; float*aus=malloc(12*N+64);
 // zust 1 = Klappe zu, Ruhe; 0 = läuft; 2 = dreht
 int oben=1; // welche Hälfte (Vorzeichen y lokal) gerade oben ist
 while(1){ if(zust==1&&t>=0&&tz>=RUHE){ zust=0;zu=0;tz=0;tl=0;letzt=0; fprintf(stderr,"Runde %d Loch %.0f ab %.2f: ",runde+1,LO,t);} 
  if(zust==0&&st%150==0){ unten=0; for(int i=0;i<N;i++) if(y[i]*oben<-4) unten++; if(unten>letzt){letzt=unten;tl=tz;} int fertig=unten==N; if((fertig&&tz-tl>0.25)||tz-tl>STAU){ fprintf(stderr,"%s %d/%d nach %.2f s\n",fertig?"leer":"STAU",unten,N,tl); if(!fertig){ taps++; tapt=0; tl=tz; fprintf(stderr,"  Klopfer %d bei %.2f\n",taps,t); } else if(runde+1>=RU){ zust=3; tz=0; } else { zust=2;zu=1;tz=0; } } }
  if(zust==2){ double u=tz/DREH; if(u>=1){ win+=0; phase+=M_PI; win=phase; om=al=0; oben=-oben; runde++; LO=atof(v[5+runde]); bau(); memset(wsh,0,sizeof wsh); zust=1;tz=0; } else { win=phase+M_PI*(u-sin(2*M_PI*u)/(2*M_PI)); om=M_PI/DREH*(1-cos(2*M_PI*u)); al=M_PI/DREH/DREH*2*M_PI*sin(2*M_PI*u); } }
  if(zust==3&&tz>2.0) break; off=0; double ta=0; if(tapt<0.16){ double q=2*M_PI/0.16; off=HUB*sin(q*tapt); ta=-HUB*q*q*sin(q*tapt); tapt+=dt; }
  double gx=-G*sin(win),gy=-G*cos(win); gx-=ta*cos(win); gy+=ta*sin(win); if(st%6==0){ double mx=0; for(int i=0;i<N;i++){ double d=(x[i]-lx[i])*(x[i]-lx[i])+(y[i]-ly[i])*(y[i]-ly[i]); if(d>mx)mx=d; } if(mx>9){ liste(); memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y);} }
  for(int i=0;i<N;i++){ fx[i]=m[i]*(gx+om*om*x[i]+2*om*vy[i]+al*y[i]); fy[i]=m[i]*(gy+om*om*y[i]-2*om*vx[i]-al*x[i]); tq[i]=0; }
  for(int i=0;i<N;i++) for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j],d2=dx*dx+dy*dy; if(d2>=R*R){sh[i][q]=0;continue;} double d=sqrt(d2),nx=dx/d,ny=dy/d,tx=-ny,ty=nx,me=m[i]*m[j]/(m[i]+m[j]),vn=(vx[i]-vx[j])*nx+(vy[i]-vy[j])*ny,vt=(vx[i]-vx[j])*tx+(vy[i]-vy[j])*ty-w[i]*r[i]-w[j]*r[j],cc=2*GAM*sqrt(KN*me),f=KN*(R-d)-cc*vn; if(f<0)f=0; sh[i][q]+=vt*dt; double ft=-0.6*KN*sh[i][q]-cc*0.5*vt,mx=MU*f; if(fabs(ft)>mx){ ft=ft>0?mx:-mx; sh[i][q]=-ft/(0.6*KN);} double Fx=f*nx+ft*tx,Fy=f*ny+ft*ty; fx[i]+=Fx;fy[i]+=Fy;fx[j]-=Fx;fy[j]-=Fy; tq[i]-=ft*r[i]; tq[j]-=ft*r[j]; }
  for(int i=0;i<N;i++) for(int q=0;q<nS-(zu?0:1);q++){ Seg*g=&S[q]; double ex=g->bx-g->ax,ey=g->by-g->ay,u=((x[i]-g->ax)*ex+(y[i]-g->ay)*ey)/(ex*ex+ey*ey); u=u<0?0:u>1?1:u; double dx=x[i]-g->ax-u*ex,dy=y[i]-g->ay-u*ey,d2=dx*dx+dy*dy; if(d2>=r[i]*r[i]){wsh[i][q]=0;continue;} double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,tx=-ny,ty=nx,vn=vx[i]*nx+vy[i]*ny,vt=vx[i]*tx+vy[i]*ty-w[i]*r[i],cc=2*GAM*sqrt(KN*m[i]*0.5),f=KN*(r[i]-d)-cc*vn; if(f<0)f=0; wsh[i][q]+=vt*dt; double ft=-0.6*KN*wsh[i][q]-cc*0.5*vt,mx=MU*f; if(fabs(ft)>mx){ft=ft>0?mx:-mx; wsh[i][q]=-ft/(0.6*KN);} fx[i]+=f*nx+ft*tx; fy[i]+=f*ny+ft*ty; tq[i]-=ft*r[i]; }
  for(int i=0;i<N;i++){ vx[i]+=fx[i]/m[i]*dt; vy[i]+=fy[i]/m[i]*dt; w[i]+=tq[i]/I[i]*dt; x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; a[i]+=w[i]*dt; }
  if(t>=fb/60.0){ float h[6]={(float)win,(float)LO,(float)zust,(float)runde,(float)off,(float)taps}; fwrite(h,4,6,o); for(int i=0;i<N;i++){aus[2*i]=x[i];aus[2*i+1]=y[i];} fwrite(aus,4,2*N,o); fb++; }
  t+=dt; tz+=dt; st++; if(t>90)break; }
 fprintf(stderr,"Ende %.2f, %d Bilder\n",t,fb); fclose(o); char p[300]; snprintf(p,300,"%s.r",v[1]); o=fopen(p,"wb"); for(int i=0;i<N;i++){float f=r[i];fwrite(&f,4,1,o);} fclose(o); return 0; }
