#include<bits/stdc++.h>
using namespace std;
int A[125][125],M[125][125],N[125],I[125],R[125];
using P=array<int,9>;
P add(P a,P b,int c=1){for(int i=0;i<9;i++)a[i]=A[a[i]][M[c][b[i]]];return a;}
P mul(P a,P b){P z{};for(int i=0;i<=4;i++)for(int j=0;j<=4;j++)z[i+j]=A[z[i+j]][M[a[i]][b[j]]];return z;}
int eval(P a,int x){int z=0;for(int i=8;i>=0;i--)z=A[M[z][x]][a[i]];return z;}
bool sq(P a){
 int d=8;while(d&&!a[d])d--;if(!d&&!a[d])return true;
 if(d%2||!R[a[d]])return false;P z{};z[d/2]=R[a[d]];
 for(int j=1;j<=d/2;j++)z[d/2-j]=M[I[M[2][z[d/2]]]][A[a[d-j]][N[mul(z,z)[d-j]]]];
 return mul(z,z)==a;
}
int deg(P p){int i=8;while(i&&!p[i])i--;return i;}
P divide(P a,P b,P&r){
 int d=deg(b);P z{};assert(b[d]);
 for(int i=deg(a);i>=d;i--){int c=z[i-d]=M[a[i]][I[b[d]]];for(int j=0;j<=d;j++)a[i-d+j]=A[a[i-d+j]][N[M[c][b[j]]]];}
 r=a;return z;
}
bool alt(P a){
 int d=deg(a);if(!d)return !a[0]||R[a[0]];
 P b{},r;for(int i=1;i<=d;i++)b[i-1]=M[i%5][a[i]];
 if(b==P{})return false;
 P p=a;while(b!=P{}){divide(p,b,r);p=b;b=r;}
 P h=divide(a,p,r);if(2*deg(h)>d)return false;
 P g=divide(a,mul(h,h),r);return r==P{}&&alt(g);
}
bool both(P a){bool v=sq(a);assert(alt(a)==v);return v;}
map<P,set<P>> table;
void put(P u,P v,P h){
 P a=mul(u,u),b=mul(v,v),t=mul(add(a,b,3),h);
 if(t[2]>2)return;
 for(int i=0;i<125;i++)if(!eval(t,i))return;
 for(int i=0;i<125;i++){
 P z=t;for(int j=3;j>=0;j--)for(int k=j;k<4;k++)z[k]=A[z[k]][M[i][z[k+1]]];
 reverse(z.begin(),z.begin()+5);for(int&x:z){int c=I[z[4]];x=M[x][c];}
 int r=z[3];
 for(int j=3;j>=0;j--)for(int k=j;k<4;k++)z[k]=A[z[k]][M[r][z[k+1]]];
 if(z[2]<3&&z<t)return;
 }
 P w=mul(add(a,b,2),h),g=mul(mul(u,v),h);
 for(int i=0;i<125;i++)for(int j=0;j<125;j++)if(A[M[i][i]][M[3][M[j][j]]]==4){
 P y=add(add(P{},w,j),g,M[2][i]);table[t].insert(mul(y,y));}
}
int main(){
 for(int a=0;a<125;a++)for(int b=0;b<125;b++){
 int p[5]={},s=0;
 for(int i=0,k=1;i<3;i++,k*=5){s+=k*((a/k+b/k)%5);for(int j=0,l=1;j<3;j++,l*=5)p[i+j]+=a/k%5*(b/l%5);}
 for(int i=4;i>=3;i--){p[i-2]+=4*p[i];p[i-3]+=4*p[i];}
 A[a][b]=s;M[a][b]=p[0]%5+5*(p[1]%5)+25*(p[2]%5);
 if(!s)N[a]=b;if(M[a][b]==1)I[a]=b;R[M[a][a]]=a;}
 for(int a=1;a<125;a++)assert(I[a]);assert(!R[2]);
 for(int a=0;a<125;a++)for(int b=0;b<125;b++)for(int c=0;c<125;c++)
 put(P{a,0,1},P{b,c},P{1});
 for(int a=0;a<125;a++)for(int b=1;b<125;b++)for(int c=1;c<125;c++)
 put(P{a,1},P{b},add(mul(P{N[a],1},P{N[a],1}),P{M[3][M[c][c]]}));
 long long count=0,test=0,hits=0;
 for(auto&[t,e]:table){
 P T=mul(t,t);
 vector<P> v(e.begin(),e.end());vector<array<int,125>> y(v.size());int u[125];
 for(int i=0;i<125;i++){u[i]=eval(T,i);for(int j=0;j<v.size();j++)y[j][i]=eval(v[j],i);}
 for(int j=0;j<v.size();j++)for(int l=0;l<v.size();l++){
 count++;int mask=7;
 for(int i=0;i<125&&mask;i++)for(int k:{5,4,7,8}){
 int z=A[M[6-k/3-k%3][u[i]]][A[M[k/3][y[j][i]]][M[k%3][y[l][i]]]];
 if(z&&!R[z])mask&=k==5?0:k==4?4:k==7?1:2;}
 if(!mask)continue;test++;
 for(int k:{5,4,7,8})if(!both(add(add(add(P{},T,6-k/3-k%3),v[j],k/3),v[l],k%3)))mask&=k==5?0:k==4?4:k==7?1:2;
 if(mask){bool independent=false; for(int a=0;a<8;a++)for(int b=a+1;b<8;b++)for(int c=b+1;c<=8;c++){int det=0;for(auto u:{array<int,3>{a,b,c},array<int,3>{b,c,a},array<int,3>{c,a,b}}){auto [r,s,t]=u;det=A[det][M[T[r]][A[M[v[j][s]][v[l][t]]][N[M[v[l][s]][v[j][t]]]]]];}if(det)independent=true;}if(!independent)mask=0;}
 if(mask){hits++;if(hits<3){for(auto p:{T,v[j],v[l]}){for(int x:p)cout<<x<<" ";cout<<endl;}}}
 }}
 cout<<table.size()<<" "<<count<<" "<<test<<" "<<hits<<endl;
}

