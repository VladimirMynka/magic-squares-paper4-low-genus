#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
B A[25][25],M[25][25],N[25],I[25],C[25],R[25];
int q;
struct P{
 B v[25]={};
 int d()const{int i=24;while(i&&!v[i])i--;return i;}
 bool operator<(const P&b)const{return memcmp(v,b.v,25)<0;}
 P bar()const{P b;for(int i=0;i<=6;i++)b.v[i]=C[v[i]];return b;}
 P operator*(const P&b)const{P z;int l=d(),r=b.d();assert(l+r<=24);
 for(int i=0;i<=l;i++)for(int j=0;j<=r;j++)z.v[i+j]=A[z.v[i+j]][M[v[i]][b.v[j]]];return z;}
 P add(const P&b,int c=1)const{P z;for(int i=0;i<25;i++)z.v[i]=A[v[i]][M[c][b.v[i]]];return z;}
 P mul(int c)const{P z;for(int i=0;i<25;i++)z.v[i]=M[c][v[i]];return z;}
 int eval(int x)const{int a=0;for(int i=d();i>=0;i--)a=A[M[a][x]][v[i]];return a;}
 P shift(int x)const{P z=*this;for(int i=5;i>=0;i--)for(int j=i;j<6;j++)z.v[j]=A[z.v[j]][M[x][z.v[j+1]]];return z;}
 P center()const{return shift(N[q==5?v[5]%5:v[5]]);}
 int key()const{int u=0;for(int i=5;i>=0;i--)u=25*u+v[i];return u;}
 P div(P b,P&r)const{P a=*this,z;int j=b.d();assert(b.v[j]);
 for(int i=d();i>=j;i--){int c=z.v[i-j]=M[a.v[i]][I[b.v[j]]];for(int h=0;h<=j;h++)a.v[i-j+h]=A[a.v[i-j+h]][M[N[c]][b.v[h]]];}r=a;return z;}
};
P one{{1}};
P gcdp(P a,P b){while(b.d()||b.v[0]){P r;a.div(b,r);a=b;b=r;}return a;}
P mon(int d,int n){P a;a.v[d]=1;for(int i=0;i<d;i++,n/=25)a.v[i]=n%25;return a;}
vector<P> facs;
void split(P a,vector<P>&f){
 for(P b:facs){if(2*b.d()>a.d())break;P r,z=a.div(b,r);if(!r.d()&&!r.v[0]){f.push_back(b);split(z,f);return;}}
 f.push_back(a);
}
bool small(P a,int k){
 for(int i=1;i<q;i++){P z=a;int c=1;for(int j=5;j>=0;j--){c=M[c][i];z.v[j]=M[c][a.v[j]];}
 if(z.key()<k||(q==5&&z.bar().key()<k))return true;}return false;
}
bool canon(P a){
 int k=a.key();if(small(a,k))return false;
 for(int i=0;i<q;i++){P z=a.shift(i);if(!z.v[0]){if(q==5)return false;continue;}
 reverse(z.v,z.v+7);z=z.mul(I[z.v[6]]).center();if(small(z,k))return false;}return true;
}
bool sq(P a){
 int d=a.d();if(!d&&!a.v[0])return true;
 int b=R[a.v[d]];if(d%2||!b||(q==5&&b>=5))return false;
 P z;z.v[d/2]=b;int c=I[A[b][b]];
 for(int i=1;i<=d/2;i++){int s=a.v[d-i];for(int j=1;j<i;j++)s=A[s][N[M[z.v[d/2-j]][z.v[d/2-i+j]]]];
 z.v[d/2-i]=M[c][s];}
 P w=z*z;return !memcmp(a.v,w.v,25);
}
bool alt(P a){
 int d=a.d();if(!d&&!a.v[0])return true;
 if(!R[a.v[d]]||(q==5&&R[a.v[d]]>=5))return false;
 if(!d)return true;
 P b;for(int i=1;i<=d;i++)b.v[i-1]=M[i%5][a.v[i]];
 if(!b.d()&&!b.v[0]){P z;for(int i=0;i<=d;i+=5)z.v[i/5]=C[a.v[i]];return alt(z);}
 P r,h=a.div(gcdp(a,b),r);if(h.d()*2>d)return false;
 P z=a.div(h*h,r);return !r.d()&&!r.v[0]&&alt(z);
}
bool both(P a){bool v=sq(a);assert(v==alt(a));return v;}
struct Entry{P x;B val[25];int mask;};
long long keys,pairs,checks,hits[3];
int ok[25][25][25];
set<P> seen;
void run(P a){
 P t=q==5?a*a.bar():a;if(q==5&&!seen.insert(t).second)return;
 keys++;vector<P> f;split(a,f);
 if(q==5){int n=f.size();for(int i=0;i<n;i++)f.push_back(f[i].bar());}
 sort(f.begin(),f.end());vector<pair<P,int>> fs;
 for(P b:f){if(fs.empty()||fs.back().first<b)fs.push_back({b,1});else fs.back().second++;}
 P T=t*t;vector<Entry> e;
 auto gen=[&](auto&&self,int i,P b,P h)->void{
 if(i<(int)fs.size()){
 auto [p,n]=fs[i];self(self,i+1,b,h);P z=one;
 for(int j=1;j<=n;j++){z=z*p;self(self,i+1,b*z,h);if(q==25)self(self,i+1,b,h*z);}return;}
 if(!b.d())return;
 if(q==5){h=b.bar();if(gcdp(b,h).d())return;}
 if(b.d()!=h.d()||!(b<h))return;
 P r,l=t.div(b*h,r);if(r.d()||r.v[0])return;
 P u=l*b*b,v=l*h*h;
 for(int c=1;c<25;c++)if(c<N[c]&&(q==25||M[c][C[c]]==4)){
 P w=u.mul(c).add(v,I[c]).mul(I[10]);P x=(w*w).add(T,4);
 assert(alt(T.add(x,2)));
 Entry g{x,{},0};for(int j=0;j<25;j++)g.val[j]=x.eval(j);
 for(int k=0;k<(int)fs.size();k++){P rem;x.div(fs[k].first,rem);if(!rem.d()&&!rem.v[0])g.mask|=1<<k;}
 e.push_back(g);}
 };
 gen(gen,0,one,one);
 int tv[25];for(int i=0;i<25;i++)tv[i]=T.eval(i);
 for(auto &b:e)for(auto &h:e){
 if(b.mask&h.mask)continue;
 pairs++;int mask=7;for(int i=0;i<25&&mask;i++)mask&=ok[tv[i]][b.val[i]][h.val[i]];
 if(!mask)continue;
 checks++;
 for(int k:{5,4,7,8}){if(!mask)break;int bit=k==5?0:k==4?4:k==7?1:2;
 if(mask!=bit&&!both(T.add(b.x,k/3).add(h.x,k%3)))mask&=bit;}
 if(mask){for(int i=0;i<3;i++)if(mask>>i&1)hits[i]++;
 if(accumulate(hits,hits+3,0LL)<20){for(P z:{T,b.x,h.x}){for(int j=0;j<=z.d();j++)cout<<int(z.v[j])<<",";cout<<" ";}cout<<mask<<endl;}}
 }
}
int main(int argc,char**argv){
 q=atoi(argv[1]);
 for(int a=0;a<25;a++)for(int b=0;b<25;b++){
 int x=a%5,y=a/5,u=b%5,v=b/5;
 A[a][b]=(x+u)%5+5*((y+v)%5);M[a][b]=(x*u+2*y*v)%5+5*((x*v+y*u)%5);
 if(!A[a][b])N[a]=b;if(M[a][b]==1)I[a]=b;C[a]=x+5*((5-y)%5);R[M[a][a]]=a;}
 for(int t=0;t<25;t++)for(int x=0;x<25;x++)for(int y=0;y<25;y++){
 int m=7;for(int k:{4,5,7,8}){int z=A[t][A[M[k/3][x]][M[k%3][y]]];
 if(z&&(!R[z]))m&=k==5?0:k==4?4:k==7?1:2;}ok[t][x][y]=m;}
 for(int d=1,n=25;d<=3;d++,n*=25)for(int i=0;i<n;i++){
 P p=mon(d,i);bool good=true;if(d>1)for(int j=0;j<25;j++)if(!p.eval(j))good=false;if(good)facs.push_back(p);}
 for(int i=0;i<(q==5?2:1);i++)for(int n=0;n<9765625;n++){
 P a=mon(6,n);a.v[5]=5*i;if(canon(a))run(a);}
 cout<<q<<" "<<keys<<" "<<pairs<<" "<<checks;for(auto h:hits)cout<<" "<<h;cout<<endl;
}

