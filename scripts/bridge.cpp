#include <iostream>
#include <numeric>
using namespace std;
int primes[]={7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199};
bool ok[200][200][200];
int main(){
for(int p:primes){
bool sq[200]={};
for(int i=0;i<p;i++)sq[i*i%p]=1;
for(int a=0;a<p;a++)for(int b=0;b<p;b++){
long u=a*a+b*b,v=u*u%p,h=4L*a*b*(a*a-b*b)%p;
long d=(17*v*v+6*v*h-7*h*h)%p,n=(13*v*v-2*v*h+5*h*h)%p;
long F=((2*v+h)*d*d-(v+h)*n*n)%p;
ok[p][a][b]=sq[(F+p)%p];
}}
for(int a=1;a<=6000;a++)for(int b=-6000;b<=6000;b++){
if(!b||a==abs(b))continue;
bool pass=true;
for(int p:primes)if(!ok[p][(b%p+p)%p][a%p]){pass=false;break;}
if(pass&&gcd(a,b)==1)cout<<b<<" "<<a<<"\n";
}}
