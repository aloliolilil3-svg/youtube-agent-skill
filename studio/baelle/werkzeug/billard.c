// Billard mit echter Physik (7-Fuß-Tisch 0.99 x 1.98 m): Gleiten -> Rollen, Stöße mit Restitution, Banden, Taschen. Versuch Nr = Zufallssaat.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
#define N 16
static const double W=.99,L=1.98,R=.028575,G=9.81; static double MU=.2,MR=.0075,EB=.96,EW=.82,CM=.092,SM=.072,V0=7,V1=13;
typedef struct{double x[N],y[N],vx[N],vy[N],wx[N],wy[N];int in[N];double tin[N];}T; // w = Oberflächengeschwindigkeit durch Rollen
static double u01(uint64_t*s){*s+=0x9E3779B97F4A7C15ull;uint64_t z=*s;z=(z^(z>>30))*0xBF58476D1CE4E5B9ull;z=(z^(z>>27))*0x94D049BB133111EBull;z^=z>>31;return (z>>11)*(1.0/9007199254740992.0);}
static void start(T*t,uint64_t nr){uint64_t s=nr*0x2545F4914F6CDD1Dull+77;memset(t,0,sizeof*t);int k=1;double y0=L*.27;
  for(int r=0;r<5;r++)for(int c=0;c<=r;c++){t->x[k]=W/2+(c-r*.5)*(2*R+.0004)+(u01(&s)-.5)*.0003;t->y[k]=y0-r*(R*sqrt(3)+.00035)+(u01(&s)-.5)*.0003;k++;}
  t->x[0]=.12+.75*u01(&s);t->y[0]=L*(.74+.12*u01(&s));double ax=W/2+(u01(&s)-.5)*.10,ay=y0,v=V0+(V1-V0)*u01(&s),d=hypot(ax-t->x[0],ay-t->y[0]);t->vx[0]=v*(ax-t->x[0])/d;t->vy[0]=v*(ay-t->y[0])/d;double sp=-.6+1.6*u01(&s);t->wx[0]=t->vx[0]*sp;t->wy[0]=t->vy[0]*sp;}
static double Tend;
static int lauf(T*t,FILE*f,double hz,int abbruch){double zeit=0,nx=0;int n=0;for(;;){double vm=0;for(int i=0;i<N;i++)if(!t->in[i]){double v=t->vx[i]*t->vx[i]+t->vy[i]*t->vy[i];if(v>vm)vm=v;}
    vm=sqrt(vm);if(f)while(nx<=zeit+1e-12){for(int i=0;i<N;i++)fprintf(f,"%d %d ",t->in[i]?-1:(int)lround(t->x[i]*1e4),t->in[i]?-1:(int)lround(t->y[i]*1e4));fprintf(f,"\n");nx+=1/hz;}
    if(vm<.004||zeit>40)break;if(abbruch&&(t->in[0]||zeit>3&&n<3||zeit>6&&n<7||zeit>10&&n<11))return t->in[0]?-1:n;double dt=.2*R/vm;if(dt>1./300)dt=1./300;zeit+=dt;
    for(int i=0;i<N;i++){if(t->in[i])continue;double sx=t->vx[i]-t->wx[i],sy=t->vy[i]-t->wy[i],s=sqrt(sx*sx+sy*sy);
      if(s>1e-4){double dv=MU*G*dt,mx=s/3.5;if(dv>mx)dv=mx;t->vx[i]-=dv*sx/s;t->vy[i]-=dv*sy/s;t->wx[i]+=2.5*dv*sx/s;t->wy[i]+=2.5*dv*sy/s;}
      else{double v=sqrt(t->vx[i]*t->vx[i]+t->vy[i]*t->vy[i]);if(v>0){double q=1-MR*G*dt/v;if(q<0)q=0;t->vx[i]*=q;t->vy[i]*=q;t->wx[i]=t->vx[i];t->wy[i]=t->vy[i];}}
      t->x[i]+=t->vx[i]*dt;t->y[i]+=t->vy[i]*dt;}
    for(int i=0;i<N;i++)if(!t->in[i])for(int j=i+1;j<N;j++)if(!t->in[j]){double dx=t->x[j]-t->x[i],dy=t->y[j]-t->y[i],q=dx*dx+dy*dy;if(q<4*R*R){double d=sqrt(q);dx/=d;dy/=d;double vn=(t->vx[i]-t->vx[j])*dx+(t->vy[i]-t->vy[j])*dy,p=(2*R-d)*.5;t->x[i]-=p*dx;t->y[i]-=p*dy;t->x[j]+=p*dx;t->y[j]+=p*dy;if(vn>0){double J=.5*(1+EB)*vn;t->vx[i]-=J*dx;t->vy[i]-=J*dy;t->vx[j]+=J*dx;t->vy[j]+=J*dy;if(f&&vn>.15)fprintf(stderr,"K %.3f %.2f %.0f\n",zeit,vn,(t->x[i])*1e4);}}}
    for(int i=0;i<N;i++){if(t->in[i])continue;double x=t->x[i],y=t->y[i];if(x>.2&&x<W-.2&&y>.2&&y<L-.2)continue;double X=x<W/2?x:W-x,Y=y<L/2?y:L-y,sx=x<W/2?1:-1,sy=y<L/2?1:-1,M=L/2-Y;
      if(X+Y<.052||X<-.004&&M<SM||X<-.05||Y<-.05){t->in[i]=1;t->tin[i]=zeit;if(i)n++;if(f)fprintf(stderr,"P %.3f %d %d %d\n",zeit,i,(int)lround(x*1e4),(int)lround(y*1e4));continue;}
      double vx=t->vx[i]*sx,vy=t->vy[i]*sy,wx=t->wx[i]*sx,wy=t->wy[i]*sy;int tr=0;
      if(X<R&&Y>=CM&&M>=SM){if(vx<0){vx=-EW*vx;wx*=-.3;tr=1;}X=R;}if(Y<R&&X>=CM){if(vy<0){vy=-EW*vy;wy*=-.3;tr=1;}Y=R;}
      double P[3][2]={{0,CM},{CM,0},{0,L/2-SM}};for(int k=0;k<3;k++){double dx=X-P[k][0],dy=Y-P[k][1],q=dx*dx+dy*dy;if(q<R*R&&q>0&&!((k==0&&Y>CM)||(k==1&&X>CM)||(k==2&&M>SM))){double d=sqrt(q);dx/=d;dy/=d;X=P[k][0]+dx*R;Y=P[k][1]+dy*R;double vn=vx*dx+vy*dy;if(vn<0){vx-=(1+.6)*vn*dx;vy-=(1+.6)*vn*dy;tr=1;}}}
      if(tr){if(f)fprintf(stderr,"B %.3f %.2f %.0f\n",zeit,hypot(vx,vy),x*1e4);t->vx[i]=vx*sx;t->vy[i]=vy*sy;t->wx[i]=wx*sx;t->wy[i]=wy*sy;}
      t->x[i]=x<W/2?X:W-X;t->y[i]=y<L/2?Y:L-Y;}
    if(n==15){if(!f){Tend=zeit;return 15;}}}
  Tend=zeit;return n;}
int main(int a,char**v){char*e;if((e=getenv("P")))sscanf(e,"%lf,%lf,%lf,%lf,%lf,%lf,%lf",&MR,&EB,&EW,&CM,&SM,&V0,&V1);T t;if(v[1][0]=='r'){start(&t,strtoull(v[2],0,10));int n=lauf(&t,stdout,60,0);fprintf(stderr,"E %d %d %.2f\n",n,t.in[0],Tend);return 0;}
  uint64_t A=strtoull(v[2],0,10),B=strtoull(v[3],0,10),st=strtoull(v[4],0,10);int mind=atoi(v[5]);long h[17]={0};for(uint64_t i=A;i<B;i+=st){start(&t,i);int n=lauf(&t,0,0,1);h[n+1]++;if(n>=mind)printf("T %lu %d %.2f %.3f\n",i,n,Tend,t.tin[0]);}
  printf("H");for(int i=0;i<17;i++)printf(" %ld",h[i]);printf("\n");}
