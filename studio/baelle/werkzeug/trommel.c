// Trommel (Film 488): Kleine, mittlere und große Bälle liegen gemischt in einer Trommel. Die Trommel dreht sich nur – die Bälle sortieren sich von selbst (kleine innen, große außen). Danach rückwärts, dann sehr schnell, dann Stopp.
// Echte 2D-Physik (weiche Kontakte, Reibung, Drehung), nichts wird gelenkt. trommel AUSGABE SAAT RK RM RG ANTEIL "t:omega t:omega …" DAUER   (omega rad/s, plus = im Uhrzeigersinn, dazwischen linear)
// Ausgabe int16 je Bild (60/s): Trommelwinkel*1000 (mod 2pi), omega*1000, Sortierung*10000, 0; dann x*16, y*16, Winkel*100 je Ball. Datei .e: Zahl, Radien, Arten
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define MAXN 1200
static double x[MAXN],y[MAXN],vx[MAXN],vy[MAXN],w[MAXN],a[MAXN],r[MAXN],m[MAXN],I[MAXN],fx[MAXN],fy[MAXN],tq[MAXN],sh[MAXN][40],wsh[MAXN]; static int nn[MAXN],nb[MAXN][40],N,art[MAXN];
static unsigned long long s; static double rnd(){ s^=s<<13; s^=s>>7; s^=s<<17; return (s%1000000007ULL)/1000000007.0; }
static const double G=2100,KN=6e5,GAM=0.35,MU=0.5,MW=0.95,R0=446; static double T[40],O[40]; static int nT;
static double om(double t){ if(t<=T[0]) return O[0]; for(int i=1;i<nT;i++) if(t<T[i]) return O[i-1]+(O[i]-O[i-1])*(t-T[i-1])/(T[i]-T[i-1]); return O[nT-1]; }
static void liste(){ static int al[MAXN][40]; static double as[MAXN][40]; static int an[MAXN]; for(int i=0;i<N;i++){ an[i]=nn[i]; memcpy(al[i],nb[i],sizeof nb[i]); memcpy(as[i],sh[i],sizeof sh[i]); nn[i]=0; } for(int i=0;i<N;i++) for(int j=0;j<i;j++){ double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j]+7; if(dx*dx+dy*dy<R*R){ int p=r[i]>=r[j]?i:j,q=p==i?j:i; if(nn[p]>=40){p=q;q=p==i?j:i;} if(nn[p]<40){ int k=nn[p]++; nb[p][k]=q; sh[p][k]=0; for(int u=0;u<an[p];u++) if(al[p][u]==q) sh[p][k]=as[p][u]; } } } }
// Sortierung: Anteil gleichfarbiger Berührung, nach Fläche gewogen (0 = zufällig, 1 = alles gleich)
static double sortiert(){ double g=0,al=0; for(int i=0;i<N;i++) for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double wg=r[i]*r[j]; al+=wg; if(art[i]==art[j]) g+=wg; } return al>0?g/al:0; }
int main(int c,char**v){ s=strtoull(v[2],0,10)*2654435761ULL+99991; double RR[3]={atof(v[3]),atof(v[4]),atof(v[5])},an=atof(v[6]); char*k=strtok(v[7]," "); while(k){ sscanf(k,"%lf:%lf",&T[nT],&O[nT]); nT++; k=strtok(0," "); } double D=atof(v[8]),dt=1/12000.0; FILE*o=fopen(v[1],"wb"); char p[300]; snprintf(p,300,"%s.e",v[1]); FILE*e=fopen(p,"w");
 double A=an*M_PI*R0*R0*0.83/3; int zz[3]; for(int q=0;q<3;q++) zz[q]=(int)(A/(M_PI*RR[q]*RR[q])); int ges=zz[0]+zz[1]+zz[2]; int*ord=malloc(4*ges); int u=0; for(int q=0;q<3;q++) for(int i=0;i<zz[q];i++) ord[u++]=q; for(int i=ges-1;i>0;i--){ int j=(int)(rnd()*(i+1)); int h=ord[i];ord[i]=ord[j];ord[j]=h; }
 // gemischt einstreuen: Reihen von unten, dann 1,5 s setzen lassen (nicht im Film)
 for(int i=0;i<ges;i++){ double q=RR[ord[i]]*(0.97+0.06*rnd()),bx=0,by=-1e9; for(int k2=0;k2<24;k2++){ double X=(2*rnd()-1)*(R0-q-4),Y=sqrt((R0-q-2)*(R0-q-2)-X*X); for(;Y>-R0+q;){ int frei=1; for(int j=0;j<N;j++){ double dx=X-x[j],dy=Y-y[j],R=q+r[j]+.5; if(dx*dx+dy*dy<R*R){frei=0;break;} } if(frei) break; Y-=3; } if(Y>by&&X*X+Y*Y<(R0-q-1)*(R0-q-1)){by=Y;bx=X;} } if(by<-1e8){ fprintf(stderr,"zu voll\n"); return 1; } x[N]=bx; y[N]=by; r[N]=q; art[N]=ord[i]; m[N]=q*q/196; I[N]=.5*m[N]*q*q; N++; }
 liste(); static double lx[MAXN],ly[MAXN]; memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y); double t=-4,W=0; long st=0; int fb=0; short*aus=malloc(6*MAXN+64); double al0=0;
 while(t<D){ double oo=t<0?om(0)*fmin(1,fmax(0,(t+2.6)/.7)):om(t); W+=oo*dt; double vm=0;
  if(st%4==0){ double mx=0; for(int i=0;i<N;i++){ double d=(x[i]-lx[i])*(x[i]-lx[i])+(y[i]-ly[i])*(y[i]-ly[i]); if(d>mx)mx=d; } if(mx>10){ liste(); memcpy(lx,x,sizeof x); memcpy(ly,y,sizeof y);} }
  for(int i=0;i<N;i++){ fx[i]=0; fy[i]=m[i]*G; tq[i]=0; }
  for(int i=0;i<N;i++) for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double dx=x[i]-x[j],dy=y[i]-y[j],R=r[i]+r[j],d2=dx*dx+dy*dy; if(d2>=R*R){sh[i][q]=0;continue;} double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,tx=-ny,ty=nx,me=m[i]*m[j]/(m[i]+m[j]),vn=(vx[i]-vx[j])*nx+(vy[i]-vy[j])*ny,vt=(vx[i]-vx[j])*tx+(vy[i]-vy[j])*ty-w[i]*r[i]-w[j]*r[j],cc=2*GAM*sqrt(KN*me),f=KN*(R-d)-cc*vn; if(f<0)f=0; sh[i][q]+=vt*dt; double ft=-0.6*KN*sh[i][q]-cc*0.5*vt,mx=MU*f; if(fabs(ft)>mx){ ft=ft>0?mx:-mx; sh[i][q]=-ft/(0.6*KN);} double Fx=f*nx+ft*tx,Fy=f*ny+ft*ty; fx[i]+=Fx;fy[i]+=Fy;fx[j]-=Fx;fy[j]-=Fy; tq[i]-=ft*r[i]; tq[j]-=ft*r[j]; }
  // Trommelwand: rau, dreht sich mit oo
  for(int i=0;i<N;i++){ double d=hypot(x[i],y[i])+1e-9; if(d+r[i]<=R0){wsh[i]=0;continue;} double nx=-x[i]/d,ny=-y[i]/d,tx=-ny,ty=nx; double wx=-oo*y[i]/d*R0,wy=oo*x[i]/d*R0; double vn=(vx[i]-wx)*nx+(vy[i]-wy)*ny,vt=(vx[i]-wx)*tx+(vy[i]-wy)*ty-w[i]*r[i],cc=2*GAM*sqrt(KN*m[i]*.5),f=KN*(d+r[i]-R0)-cc*vn; if(f<0)f=0; wsh[i]+=vt*dt; double ft=-0.6*KN*wsh[i]-cc*.5*vt,mx=MW*f; if(fabs(ft)>mx){ft=ft>0?mx:-mx; wsh[i]=-ft/(0.6*KN);} fx[i]+=f*nx+ft*tx; fy[i]+=f*ny+ft*ty; tq[i]-=ft*r[i]; }
  for(int i=0;i<N;i++){ vx[i]+=fx[i]/m[i]*dt; vy[i]+=fy[i]/m[i]*dt; w[i]+=tq[i]/I[i]*dt; x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; a[i]+=w[i]*dt; }
  if(t>=fb/60.0){ double q=sortiert(); if(fb%60==0) fprintf(stderr,"%.0fs om %.2f sort %.2f\n",t,oo,q); aus[0]=(short)lrint(fmod(W+200*M_PI,2*M_PI)*1000);aus[1]=(short)lrint(oo*1000);aus[2]=(short)lrint(q*10000);aus[3]=0; for(int i=0;i<N;i++){ aus[4+3*i]=(short)lrint((x[i]+540)*16); aus[5+3*i]=(short)lrint((y[i]+1010)*16); aus[6+3*i]=(short)lrint(fmod(a[i],2*M_PI)*100);} fwrite(aus,2,4+3*N,o); fb++; }
  t+=dt; st++; }
 fprintf(e,"{\"r\":["); for(int i=0;i<N;i++) fprintf(e,"%s%.1f",i?",":"",r[i]); fprintf(e,"],\"art\":["); for(int i=0;i<N;i++) fprintf(e,"%s%d",i?",":"",art[i]); fprintf(e,"]}\n"); fclose(o); fclose(e); fprintf(stderr,"N %d (%d %d %d), Bilder %d\n",N,zz[0],zz[1],zz[2],fb); return 0; }
