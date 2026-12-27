// Magnetkugeln auf dem Tisch (Film 512): echte Dipolkräfte und Drehmomente, Außenfeld (großer Magnet), am Ende ein Draht mit Strom in der Mitte.
// gcc -O3 -march=native -ffast-math kompass.c -o kp -lm ; ./kp ../figur/daten512/k.bin 60000 7e7 3.2 900   (B0, Draht, Reibung, Klopfen)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define N 650
#define R 13.0
#define XL 50.0
#define XR 1030.0
#define YO 440.0
#define YU 1580.0
#define MX 540.0
#define MY 1010.0
#define PF 58.0
static double x[N],y[N],vx[N],vy[N],a[N],w[N],fx[N],fy[N],tq[N],bx[N],by[N]; static int nb[N][260],nn[N]; static unsigned char kon[N][N];
static double rnd(void){ return rand()/(double)RAND_MAX; }
static double B0=60000,C0=7.0e7,GA=3.2; 
// Zeitplan (s): muss zu kompass.js passen
static const double AN=0.45,TA=3.0,SPIN=12.45,AUS=21.45,STROM=26.45,FLIP=37.05,FT=1.5; static const int NF=5; static double KICK=620;
static double glatt(double u){ u=u<0?0:u>1?1:u; return u*u*(3-2*u); }
static void feld(double t,double*b,double*w0){ *b=0;*w0=0; if(t<AN||t>=AUS) return; *b=B0*glatt((t-AN)/.12); double p=0; for(int k=1;k<4;k++) p+=M_PI/2*glatt((t-AN-TA*k)/.3); if(t>SPIN){ double s=t-SPIN,D=AUS-SPIN; p+=2*M_PI*(0.16*s+0.5*(0.52-0.16)*s*s/D); } *w0=p; }
static double strom(double t){ if(t<STROM) return 0; double v=1; for(int k=0;k<NF;k++){ double u=(t-FLIP-FT*k)/.10; if(u>=1) v=-v; else if(u>0) v*=1-2*glatt(u); } return v*glatt((t-STROM)/.25); }
int main(int c,char**v){ if(c>2)B0=atof(v[2]); if(c>3)C0=atof(v[3]); if(c>4)GA=atof(v[4]); if(c>5)KICK=atof(v[5]); int tap=1; srand(7);
 for(int i=0;i<N;i++){ int ok; do{ x[i]=XL+R+rnd()*(XR-XL-2*R); y[i]=YO+R+rnd()*(YU-YO-2*R); ok=1; for(int j=0;j<i;j++) if(hypot(x[i]-x[j],y[i]-y[j])<2*R+1.5){ok=0;break;} }while(!ok); a[i]=rnd()*2*M_PI; }
 const double d0=2*R,F0=6000,K=F0*pow(d0,4)/6,KN=26000,DN=60,I=0.5*R*R,dt=1/1500.0; FILE*o=fopen(v[1],"wb"); short aus[3*N+2]; int fb=0,neu=0; long st=0; double t=-2.6;
 while(t<46.2){
  if(st%25==0) for(int i=0;i<N;i++){ nn[i]=0; for(int j=i+1;j<N;j++){ double dx=x[i]-x[j],dy=y[i]-y[j]; if(dx*dx+dy*dy<150*150) nb[i][nn[i]++]=j; } }
  if(tap<=6&&t>=STROM+FT*(tap+0.4)){ double k=KICK*(1.12-.12*tap); for(int i=0;i<N;i++){ double q=rnd()*2*M_PI,z=k*(.5+rnd()); vx[i]+=z*cos(q); vy[i]+=z*sin(q); } tap++; }
  double b,ph; feld(t,&b,&ph); double J=strom(t); double BX=b*cos(ph),BY=b*sin(ph);
  for(int i=0;i<N;i++){ fx[i]=-GA*vx[i]; fy[i]=-GA*vy[i]; tq[i]=-9*I*w[i]; bx[i]=BX; by[i]=BY;
    if(t>25.9){ double dx=x[i]-MX,dy=y[i]-MY,r=hypot(dx,dy)+1e-9; if(r<PF+R){ double p=KN*(PF+R-r); fx[i]+=p*dx/r; fy[i]+=p*dy/r; } if(J!=0){ double q=C0*J/fmax(r,170); bx[i]+=-dy/r*q; by[i]+=dx/r*q; double mt=(-dy*cos(a[i])+dx*sin(a[i]))/r, g=-mt*C0*J/(r*r); if(g<-1500)g=-1500; if(g>1500)g=1500; fx[i]+=g*dx/r; fy[i]+=g*dy/r; } }
    double u; if((u=XL+R-x[i])>0) fx[i]+=KN*u; if((u=x[i]-XR+R)>0) fx[i]-=KN*u; if((u=YO+R-y[i])>0) fy[i]+=KN*u; if((u=y[i]-YU+R)>0) fy[i]-=KN*u; }
  for(int i=0;i<N;i++){ double ax=cos(a[i]),ay=sin(a[i]); for(int q=0;q<nn[i];q++){ int j=nb[i][q]; double dx=x[i]-x[j],dy=y[i]-y[j],r2=dx*dx+dy*dy; if(r2>140*140) continue; double r=sqrt(r2),nx=dx/r,ny=dy/r,cx=cos(a[j]),cy=sin(a[j]); double rr=fmax(r,d0*.97),k3=K/(rr*rr*rr),k4=3*k3/rr; double in=ax*nx+ay*ny,jn=cx*nx+cy*ny,ij=ax*cx+ay*cy;
     double gx=k4*(in*cx+jn*ax+ij*nx-5*in*jn*nx),gy=k4*(in*cy+jn*ay+ij*ny-5*in*jn*ny);
     if(r<d0){ double vn=(vx[i]-vx[j])*nx+(vy[i]-vy[j])*ny,p=KN*(d0-r)-DN*vn; if(p<0)p=0; gx+=p*nx; gy+=p*ny; if(!kon[i][j]){ kon[i][j]=1; if(vn<-60) neu++; } } else if(r>d0*1.15) kon[i][j]=0;
     fx[i]+=gx; fy[i]+=gy; fx[j]-=gx; fy[j]-=gy; bx[i]+=k3*(3*jn*nx-cx); by[i]+=k3*(3*jn*ny-cy); bx[j]+=k3*(3*in*nx-ax); by[j]+=k3*(3*in*ny-ay); } }
  for(int i=0;i<N;i++){ tq[i]+=(cos(a[i])*by[i]-sin(a[i])*bx[i]); vx[i]+=fx[i]*dt; vy[i]+=fy[i]*dt; w[i]+=tq[i]/I*dt; x[i]+=vx[i]*dt; y[i]+=vy[i]*dt; a[i]+=w[i]*dt; }
  if(t>=fb/60.0){ aus[0]=neu; aus[1]=0; neu=0; for(int i=0;i<N;i++){ aus[2+3*i]=lrint(x[i]*16); aus[3+3*i]=lrint(y[i]*16); double q=fmod(a[i],2*M_PI); if(q<0)q+=2*M_PI; aus[4+3*i]=lrint(q*1000); } fwrite(aus,2,3*N+2,o); if(fb%120==0) fprintf(stderr,"%.0f:%d ",t,aus[0]); fb++; }
  if(t<0)neu=0; t+=dt; st++; }
 fclose(o); fprintf(stderr,"\n%d Bilder\n",fb); return 0; }
