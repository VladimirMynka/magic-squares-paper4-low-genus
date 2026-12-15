#include<bits/stdc++.h>
using namespace std;
using ll=long long;
using V=array<int,27>;
int f[7],pw[10]={1};
V dec(int n,int d){V a{};for(int i=0;i<d;i++,n/=5)a[i]=n%5;return a;}
ll key(const V&a,int d){ll n=0;while(d)n=5*n+a[--d];return n;}
V unit(int i){V a{};a[i]=1;return a;}
int mod(int a){return (a%5+5)%5;}
int inv[]={0,1,3,2,4};
V mul(V a,int d,V b,int e){
 V z{};int h[13]={};
 for(int i=0;i<2*d-1;i++)if(a[i])for(int j=0;j<2*e-1;j++)if(b[j]){
 int u=i>d,v=j>e,m=a[i]*b[j];
 int k=i+j-u*(d+1)-v*(e+1);
 if(u&&v)h[k]+=m;else z[k+(u+v)*(d+e+1)]+=m;}
 for(int i=0;i<=d+e-6;i++)if(h[i])for(int j=0;j<=6;j++)z[i+j]+=h[i]*f[j];
 for(int i=0;i<2*(d+e)-1;i++)z[i]%=5;return z;
}
int red(V*r,int n,int d,int*p){
 int k=0;
 for(int j=0;j<d&&k<n;j++){
 int i=k;while(i<n&&!r[i][j])i++;if(i==n)continue;
 swap(r[k],r[i]);int u=inv[r[k][j]];
 for(int l=j;l<d;l++)r[k][l]=r[k][l]*u%5;
 for(i=0;i<n;i++)if(i!=k&&r[i][j]){int c=5-r[i][j];for(int l=j;l<d;l++)r[i][l]=(r[i][l]+c*r[k][l])%5;}
 p[k++]=j;}return k;
}
bool model(int n){
 V a=dec(n,7);if(!a[6])return false;
 for(int i=0;i<=6;i++)f[i]=a[i];
 V b{};for(int j=1;j<=6;j++)b[j-1]=j*a[j]%5;
 int d=6,e=5;
 while(1){while(e>=0&&!b[e])e--;if(e<0)break;
 for(int i=d;i>=e;i--){int c=5-a[i]*inv[b[e]]%5;for(int j=0;j<=e;j++)a[i-e+j]=(a[i-e+j]+c*b[j])%5;}
 swap(a,b);d=e;e--;}
 if(d)return false;
 for(int x=0;x<5;x++)for(int y=0;y<5;y++)for(int u=0;u<5;u++)for(int v=0;v<5;v++)if(mod(x*v-y*u)){
 V z{};
 for(int i=0;i<=6;i++){V t{};t[0]=f[i];
 for(int j=0;j<6;j++)for(int k=j+1;k>=0;k--)t[k]=(t[k]*(j<i?y:v)+(k?t[k-1]:0)*(j<i?x:u))%5;
 for(int j=0;j<=6;j++)z[j]=(z[j]+t[j])%5;}
 for(int c:{1,4}){V t=z;for(int j=0;j<=6;j++)t[j]=t[j]*c%5;if(t[6]&&key(t,7)<n)return false;}
 }return true;
}
vector<array<int,6>> trans;
void init(){
 for(int i=1;i<10;i++)pw[i]=5*pw[i-1];
 set<array<int,6>> s;
 for(int a=0;a<5;a++)for(int b=0;b<5;b++)for(int c=0;c<5;c++)for(int d=0;d<5;d++)if(mod(a*d-b*c)){
 array<int,6> r={mod(a*a-2*a*c-c*c),mod(2*a*b-2*a*d-2*b*c-2*c*d),mod(b*b-2*b*d-d*d),mod(a*a+c*c),mod(2*a*b+2*c*d),mod(b*b+d*d)};
 for(int j:{0,3}){int u=0;while(!r[j+u])u++;int m=j? (r[j+u]>2?4:1):inv[r[u]];for(int k=j;k<6;k++)r[k]=m*r[k]%5;}
 s.insert(r);
 }
 // normalize both by same scalar before choosing midpoint sign
 trans.assign(s.begin(),s.end());
}
ll nums[6];
void search(int n){
 vector<pair<int,int>> entries;
 set<array<int,3>> done;
 for(int i=0;i<4;i++)for(int j=i+1;j<5;j++)for(int l=0;l<pw[7-i-j];l++){
 V a=unit(i),b=unit(j);int m=l;
 for(int k=i+1;k<5;k++)if(k!=j){a[k]=m%5;m/=5;}
 for(int k=j+1;k<5;k++){b[k]=m%5;m/=5;}
 V mat[30]={};int p[30];
 for(int k=0;k<9;k++){V x=mul(a,3,unit(k),5),y=mul(b,3,unit(k),5);
 for(int h=0;h<15;h++)for(int w:{0,1}){mat[15*w+h][9*w+k]=y[h];mat[15*w+h][9*w+9+k]=(5-x[h])%5;}}
 int r=red(mat,30,27,p);if(r==27)continue;
 V basis[5];int z=0;
 for(int k=0;k<27;k++)if(find(p,p+r,k)==p+r){V v=unit(k);for(int h=0;h<r;h++)v[p[h]]=(5-mat[h][k])%5;assert(z<5);basis[z++]=v;}
 for(int h=0;h<z;h++)for(int t=0;t<pw[h];t++){
 V v=basis[h];m=t;for(int k=0;k<h;k++,m/=5)for(int w=0;w<27;w++)v[w]=(v[w]+m%5*basis[k][w])%5;
 V rows[3]={};for(int w=0;w<27;w++)rows[w/9][w%9]=v[w];
 int piv[3];assert(red(rows,3,9,piv)==3);
 if(!done.insert({int(key(rows[0],9)),int(key(rows[1],9)),int(key(rows[2],9))}).second)continue;
 for(auto g:trans){
 int x[9],y[9],c=0;
 for(int w=0;w<9;w++){
 x[w]=(g[0]*v[w]+g[1]*v[w+9]+g[2]*v[w+18])%5;
 y[w]=(g[3]*v[w]+g[4]*v[w+9]+g[5]*v[w+18])%5;
 if(!c&&x[w])c=inv[x[w]];}
 int X=0,Y=0;for(int w=8;w>=0;w--){X=5*X+c*x[w]%5;Y=5*Y+c*y[w]%5;}
 if(Y){int l=Y;while(l%5==0)l/=5;if(l%5>2){Y=0;for(int w=8;w>=0;w--)Y=5*Y+(5-c)*y[w]%5;}}
 entries.emplace_back(X,Y);
 }
 }}
 sort(entries.begin(),entries.end());entries.erase(unique(entries.begin(),entries.end()),entries.end());
 nums[0]++;nums[1]+=entries.size();
 unordered_set<ll> squares;squares.reserve(1100000);squares.insert(0);
 for(int i=1;i<pw[9];i++){int j=i;while(j%5==0)j/=5;if(j%5>2)continue;
 V a=dec(i,9);squares.insert(key(mul(a,5,a,5),19));}
 assert(squares.size()==976563);
 for(int i=0;i<(int)entries.size();i++){
 V a=dec(entries[i].first,9),b=dec(entries[i].second,9);
 V T=mul(a,5,a,5),X=mul(b,5,b,5);
 V other{};for(int h=0;h<19;h++)other[h]=(2*X[h]+4*T[h])%5;assert(squares.count(key(other,19)));
 for(int j=i+1;j<(int)entries.size()&&entries[i].first==entries[j].first;j++){
 nums[2]++;V c=dec(entries[j].second,9),Y=mul(c,5,c,5);
 int mask=15;
 for(int k:{5,4,7,8}){V t{};for(int w=0;w<19;w++)t[w]=((6-k/3-k%3)*T[w]+k/3*X[w]+k%3*Y[w])%5;
 if(!squares.count(key(t,19)))mask&=k==5?8:k==4?4:k==7?1:2;
 if(!mask)break;}
 if(!mask)continue;nums[3]++;
 if(mask==15)for(int w=0;w<19;w++)assert((X[w]+Y[w]-T[w])%5==0);
 V rows[39];int p[39],l=0;
 for(V u:{a,b,c})for(int w=0;w<13;w++)rows[l++]=mul(u,5,unit(w),7);
 if(red(rows,39,23,p)<21)continue;
 nums[4]++;if(mask==15)nums[5]++;
 cout<<"hit "<<n<<" "<<entries[i].first<<" "<<entries[i].second<<" "<<entries[j].second<<" "<<mask<<endl;
 }}
}
int main(int argc,char**argv){
 init();assert(trans.size()==30);
 if(atoi(argv[2])==0){for(int c:{1,2}){int n=3125*c+5*(5-c);V w=dec(n,7);copy(w.begin(),w.begin()+7,f);search(n);cout<<n;for(auto u:nums)cout<<" "<<u;cout<<endl;}}
 for(int n=15625;n<78125;n++)if(model(n)&&n%atoi(argv[1])==atoi(argv[2])){search(n);cout<<n;for(auto u:nums)cout<<" "<<u;cout<<endl;}
}

