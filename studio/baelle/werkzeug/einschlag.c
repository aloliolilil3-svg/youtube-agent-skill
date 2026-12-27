// Einschlag (Film 498): 2.000 kleine Bälle liegen in einem offenen Becken. Fünf schwere Bälle fallen nacheinander hinein, jeder doppelt so breit wie der davor. Gezählt wird, wie viele kleine noch im Becken sind.
// Echte 2D-Physik (weiche Kontakte, Reibung), nichts wird gelenkt. einschlag AUSGABE SAAT [DICHTE]  ·  gcc -O3 -march=native -ffast-math einschlag.c -o /tmp/ei -lm
// Bildschirm-Pixel, y nach unten. Ausgabe int16 je Bild (120/s): Zahl im Becken, Zahl große; dann x*16, y*16 je kleinem Ball; dann x*16, y*16, Winkel*100 je großem (5). Datei .e: Radien, Farbe (Schicht), Einschläge
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 2000
#define NG 5
#define MB 14
static double x[N],y[N],vx[N],vy[N],w[N],r[N],m[N],fx[N],fy[N],tq[N],sh[N][MB],wsh[N][3],lx[N],ly[N]; static int nn[N],nb[N][MB],in[N],weg[N];
static double X[NG],Y[NG],VX[NG],VY[NG],W_[NG],A[NG],R[NG]={19,38,76,152,304},M[NG],FX[NG],FY[NG],TQ[NG],SG[NG][N],SW[NG][3],SGG[NG][NG]; static int da[NG];
static unsigned long long s; static double rnd(){ s^=s<<13; s^=s>>7; s^=s<<17; return (s%1000000007ULL)/1000000007.0; }
static const double G=2100,KN=2.4e6,L=90,RR=990,BOD=1640;
static double GAM=0.32,MU=0.35,TOP=860,V0=1;
static int kopf[80][260],nxt[N];
static void liste(){ static int al[N][MB],an[N]; static double as[N][MB]; memcpy(al,nb,sizeof nb); memcpy(as,sh,sizeof sh); memcpy(an,nn,sizeof nn); memset(kopf,-1,sizeof kopf); const double C=20; for(int i=0;i<N;i++){ nn[i]=0; lx[i]=x[i]; ly[i]=y[i]; if(weg[i])continue; int a=(x[i]+200)/C,b=(y[i]+2600)/C; a=a<1?1:a>78?78:a; b=b<1?1:b>258?258:b; nxt[i]=kopf[a][b]; kopf[a][b]=i; }
 for(int a=1;a<79;a++)for(int b=1;b<259;b++)for(int i=kopf[a][b];i>=0;i=nxt[i])for(int p=-1;p<2;p++)for(int q=-1;q<2;q++)for(int j=kopf[a+p][b+q];j>=0;j=nxt[j]) if(j<i){ double dx=x[i]-x[j],dy=y[i]-y[j],D=r[i]+r[j]+3; if(dx*dx+dy*dy<D*D&&nn[i]<MB){ int k=nn[i]++; nb[i][k]=j; sh[i][k]=0; for(int z=0;z<an[i];z++) if(al[i][z]==j) sh[i][k]=as[i][z]; } } }
static inline double reib(double*z,double vt,double f,double dt){ *z+=vt*dt; double g=-KN*.5**z,mx=MU*f; if(g>mx){g=mx;*z=-g/(KN*.5);} if(g<-mx){g=-mx;*z=-g/(KN*.5);} return g; }
int main(int c,char**v){ s=strtoull(v[2],0,10)*2654435761ULL+99991; double DI=c>3?atof(v[3]):1; if(c>4)TOP=atof(v[4]); if(c>5)GAM=atof(v[5]); if(c>6)V0=atof(v[6]); double dt=1/24000.0,t=-6; long st=0; int fb=0; for(int i=0;i<30;i++)rnd();
 for(int i=0;i<N;i++){ r[i]=7.5+1.0*rnd(); m[i]=r[i]*r[i]/64; x[i]=L+14+(i%50)*17.6+3*rnd(); y[i]=BOD-14-(i/50)*21.5-3*rnd(); in[i]=1; } for(int g=0;g<NG;g++) M[g]=DI*R[g]*R[g]/64;
 double LOS[NG]={-0.62,4.0,9.0,14.6,21.2},XS[NG]={540,430,640,450,556}; FILE*o=fopen(v[1],"wb"); char p[300]; snprintf(p,300,"%s.e",v[1]); FILE*e=fopen(p,"w"); int hit[NG]={0}; static short aus[2+2*N+3*NG]; int farbe[N]; liste();
 while(t<30.5){
  if(st%4==0){ double mx=0; for(int i=0;i<N;i++) if(!weg[i]){ double dx=x[i]-lx[i],dy=y[i]-ly[i],d=dx*dx+dy*dy; if(d>mx)mx=d; } if(mx>1.7) liste(); }
  if(t<-1&&t>-6+dt) { double q=t<-2?0.9996:0.999; if(st%4==0) for(int i=0;i<N;i++){ vx[i]*=q; vy[i]*=q; } }
  for(int g=0;g<NG;g++) if(!da[g]&&t>=LOS[g]){ da[g]=1; X[g]=XS[g]; Y[g]=-R[g]-20; if(g==0) Y[g]=330; VY[g]=g?500*V0:900; W_[g]=(rnd()-.5)*4; }
  for(int i=0;i<N;i++){ fx[i]=0; fy[i]=m[i]*G; tq[i]=0; } for(int g=0;g<NG;g++){ FX[g]=0; FY[g]=M[g]*G; TQ[g]=0; }
  for(int i=0;i<N;i++) if(!weg[i]) for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double dx=x[i]-x[j],dy=y[i]-y[j],D=r[i]+r[j],d2=dx*dx+dy*dy; if(d2>=D*D){sh[i][q]=0;continue;} double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,me=m[i]*m[j]/(m[i]+m[j]),vn=(vx[i]-vx[j])*nx+(vy[i]-vy[j])*ny,vt=-(vx[i]-vx[j])*ny+(vy[i]-vy[j])*nx-w[i]*r[i]-w[j]*r[j],f=KN*(D-d)-2*GAM*sqrt(KN*me)*vn; if(f<0)f=0; double g=reib(&sh[i][q],vt,f,dt); double ax=f*nx-g*ny,ay=f*ny+g*nx; fx[i]+=ax;fy[i]+=ay;fx[j]-=ax;fy[j]-=ay;tq[i]-=g*r[i];tq[j]-=g*r[j]; }
  for(int g=0;g<NG;g++) if(da[g]) for(int i=0;i<N;i++) if(!weg[i]){ double dx=x[i]-X[g],dy=y[i]-Y[g],D=r[i]+R[g],d2=dx*dx+dy*dy; if(d2>=D*D){SG[g][i]=0;continue;} double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,me=m[i]*M[g]/(m[i]+M[g]),vn=(vx[i]-VX[g])*nx+(vy[i]-VY[g])*ny,vt=-(vx[i]-VX[g])*ny+(vy[i]-VY[g])*nx-w[i]*r[i]-W_[g]*R[g],f=KN*(D-d)-2*GAM*sqrt(KN*me)*vn; if(f<0)f=0; if(!hit[g]){hit[g]=1;fprintf(e,"hit %d %.3f %.0f %.0f %.0f\n",g,t,X[g],Y[g],hypot(VX[g],VY[g]));} double q=reib(&SG[g][i],vt,f,dt),ax=f*nx-q*ny,ay=f*ny+q*nx; fx[i]+=ax;fy[i]+=ay;FX[g]-=ax;FY[g]-=ay;tq[i]-=q*r[i];TQ[g]-=q*R[g]; }
  for(int g=0;g<NG;g++) if(da[g]) for(int h=0;h<g;h++) if(da[h]){ double dx=X[g]-X[h],dy=Y[g]-Y[h],D=R[g]+R[h],d2=dx*dx+dy*dy; if(d2>=D*D){SGG[g][h]=0;continue;} double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,K=KN*3,me=M[g]*M[h]/(M[g]+M[h]),vn=(VX[g]-VX[h])*nx+(VY[g]-VY[h])*ny,vt=-(VX[g]-VX[h])*ny+(VY[g]-VY[h])*nx-W_[g]*R[g]-W_[h]*R[h],f=K*(D-d)-2*GAM*sqrt(K*me)*vn; if(f<0)f=0; double q=reib(&SGG[g][h],vt,f,dt),ax=f*nx-q*ny,ay=f*ny+q*nx; FX[g]+=ax;FY[g]+=ay;FX[h]-=ax;FY[h]-=ay;TQ[g]-=q*R[g];TQ[h]-=q*R[h]; }
  #define WAND(px,py,pvx,pvy,pw,pr,pm,pfx,pfy,ptq,hist,drin,kk) { if(drin){ double u=L+pr-px; if(u>0){ double f=kk*u-2*GAM*sqrt(kk*pm)*pvx; if(f<0)f=0; double q=reib(&hist[0],pvy-pw*pr,f,dt); pfx+=f; pfy+=q; ptq-=q*pr; } else hist[0]=0; u=px+pr-RR; if(u>0){ double f=kk*u+2*GAM*sqrt(kk*pm)*pvx; if(f<0)f=0; double q=reib(&hist[1],-pvy-pw*pr,f,dt); pfx-=f; pfy-=q; ptq-=q*pr; } else hist[1]=0; u=py+pr-BOD; if(u>0){ double f=kk*u+2*GAM*sqrt(kk*pm)*pvy; if(f<0)f=0; double q=reib(&hist[2],pvx-pw*pr,f,dt); pfy-=f; pfx+=q; ptq-=q*pr; } else hist[2]=0; } }
  for(int i=0;i<N;i++) if(!weg[i]){ if(t<-1||(y[i]>TOP&&in[i])) WAND(x[i],y[i],vx[i],vy[i],w[i],r[i],m[i],fx[i],fy[i],tq[i],wsh[i],1,KN) else { if(y[i]<TOP) in[i]=x[i]>L&&x[i]<RR; for(int e2=0;e2<2;e2++){ double wx=e2?RR+9:L-9,wy=fmax(TOP,y[i]),dx=x[i]-wx,dy=y[i]-wy,d2=dx*dx+dy*dy,D=r[i]+9; if(d2<D*D){ double d=sqrt(d2)+1e-9,nx=dx/d,ny=dy/d,vn=vx[i]*nx+vy[i]*ny,f=KN*(D-d)-2*GAM*sqrt(KN*m[i])*vn; if(f>0){fx[i]+=f*nx;fy[i]+=f*ny;} } } } if(y[i]>2150||x[i]<-150||x[i]>1230){ weg[i]=1; x[i]=y[i]=2047; vx[i]=vy[i]=0; nn[i]=0; } }
  for(int g=0;g<NG;g++) if(da[g]) WAND(X[g],Y[g],VX[g],VY[g],W_[g],R[g],M[g],FX[g],FY[g],TQ[g],SW[g],1,KN*3)
  for(int i=0;i<N;i++) if(!weg[i]){ vx[i]+=fx[i]/m[i]*dt; vy[i]+=fy[i]/m[i]*dt; w[i]+=tq[i]/(.5*m[i]*r[i]*r[i])*dt; x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; } for(int g=0;g<NG;g++) if(da[g]){ VX[g]+=FX[g]/M[g]*dt; VY[g]+=FY[g]/M[g]*dt; W_[g]+=TQ[g]/(.5*M[g]*R[g]*R[g])*dt; X[g]+=VX[g]*dt; Y[g]+=VY[g]*dt; A[g]+=W_[g]*dt; }
  if(t>=0&&fb==0){ fprintf(e,"r"); for(int i=0;i<N;i++) fprintf(e," %.2f",r[i]); fprintf(e,"\ny"); for(int i=0;i<N;i++) fprintf(e," %.0f",y[i]); fprintf(e,"\n"); }
  if(t>=fb/120.0){ int k=0; for(int i=0;i<N;i++) if(!weg[i]&&in[i]) k++; int g2=0; for(int g=0;g<NG;g++) g2+=da[g]; aus[0]=k; aus[1]=g2; for(int i=0;i<N;i++){ aus[2+2*i]=(short)lrint(fmax(-2000,x[i])*16); aus[3+2*i]=(short)lrint(fmax(-2040,y[i])*16>32000?32000:fmax(-2040,y[i])*16); } for(int g=0;g<NG;g++){ aus[2+2*N+3*g]=da[g]?lrint(X[g]*16):0; aus[3+2*N+3*g]=da[g]?lrint(Y[g]*16):-32000; aus[4+2*N+3*g]=lrint(fmod(A[g],2*M_PI)*100); } fwrite(aus,2,2+2*N+3*NG,o); if(fb%60==0) fprintf(stderr,"%.1f:%d ",t,k); fb++; }
  t+=dt; st++; }
 fclose(o); fclose(e); fprintf(stderr,"\n%d Bilder\n",fb); return 0; }
