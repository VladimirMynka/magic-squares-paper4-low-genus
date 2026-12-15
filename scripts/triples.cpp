#include<bits/stdc++.h>
using namespace std;
using I=long long;
constexpr int N=500000;
struct AP{I a,b,c;};
vector<AP> lists[3][N+1];
int X[]={1,-1,0,-1,0,1,0,1,-1},Y[]={0,-1,1,1,0,-1,-1,1,0};
string names="ABCDEFGHJ";
bool square(I v){I r=sqrt(v);return r*r==v;}
int main(){
for(I q=1;q*q<N;q++)for(I p=q+1;p*p+q*q<=N;p++)if((p-q)%2&&gcd(p,q)==1){
I a=abs(p*p-2*p*q-q*q),b=p*p+q*q,c=p*p+2*p*q-q*q;
for(I m=1;m*c<=N;m++)for(int l=0;l<2;l++){
AP w={m*a*m*a,m*b*m*b,m*c*m*c};
lists[0][m*a].push_back(w);lists[1][m*b].push_back(w);lists[2][m*c].push_back(w);swap(a,c);
}}
for(string h:{"AB","AC","AE","AF","AJ","BD","BE","BH"}){
vector<array<int,3>> v;
for(int a=0;a<9;a++)for(int b=0;b<9;b++)for(int c=a+1;c<9;c++)if(X[a]+X[c]==2*X[b]&&Y[a]+Y[c]==2*Y[b]&&h.find_first_of(string()+names[a]+names[b]+names[c])==string::npos)v.push_back({a,b,c});
bool done=false;set<tuple<I,I,I>> seen;
for(auto P:v)for(auto Q:v)for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(!done&&P!=Q&&P[i]==Q[j]){
done=true;int a=P[i],b=P[(i+1)%3],c=Q[(j+1)%3],d=X[b]-X[a],e=Y[b]-Y[a],f=X[c]-X[a],g=Y[c]-Y[a],det=d*g-e*f;
cout<<h<<" "<<names[a]<<names[b]<<names[c]<<" det "<<det<<endl;
for(int n=1;n<=N;n++)for(auto [A,B,C]:lists[i][n])for(auto [D,E,F]:lists[j][n]){
I o=I(n)*n,r=array<I,3>{A,B,C}[(i+1)%3]-o,s=array<I,3>{D,E,F}[(j+1)%3]-o;
I x=4*(g*r-e*s)/det,y=4*(d*s-f*r)/det,z=4*o-X[a]*x-Y[a]*y;
if(z<=abs(x)+abs(y)||!x||!y||abs(x)==abs(y)||abs(x)==2*abs(y)||abs(y)==2*abs(x))continue;
int count=0;bool ok=true;
for(int k=0;k<9;k++){if(square(z+X[k]*x+Y[k]*y))count++;else if(h.find(names[k])==string::npos){ok=false;break;}}
if(ok){I m=gcd(z,gcd(x,y));if(seen.emplace(x/m,y/m,z/m).second)cout<<count<<" "<<x/m<<" "<<y/m<<" "<<z/m<<endl;}
}}}}
