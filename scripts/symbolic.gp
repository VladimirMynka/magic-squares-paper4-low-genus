default(parisizemax,512000000);
ap(t)=4*t*(t^2-1)/(1+t^2)^2
test(h,k)={my(x=(h+k)/2,y=(h-k)/2,V=[1+x,1-k,1+y,1-h,1,1+h,1-y,1+k,1-x]);if(vecmin(V)>0&&#Set(V)==9&&sum(i=1,9,issquare(V[i]))>=7,print("HIT ",V))}
run(t,rad)={my(h=ap(t),u=(t^2+2*t-1)/(1+t^2),v=(t^2-2*t-1)/(1+t^2),E=ellinit([0,2-2*h,0,-8*(1+h),0]),P=[4,8*v],Q=[2*h-2,4*u*v],A=4+2*h,B=4*A*t+8,C=6*A*t^2+24*t+2*A,D=4*A*t^3+24*t^2+4*A*t-8,e=2*u*(1+t^2),w=0);
if(!ellisoncurve(E,P)||!ellisoncurve(E,Q),error("basis"));
my(l=0);
for(i=-rad,rad,for(j=-rad,rad,for(m=-l,l,my(p=elladd(E,ellmul(E,P,i),ellmul(E,Q,j)));if(m,p=elladd(E,p,[2,m*w]));for(r=1,4,my(o=elladd(E,p,[[0],[0,0],[-4,0],[2+2*h,0]][r]));if(#o<2,next);my(x=4*o[1]+(8*(1-h)-C)/3,y=8*o[2]);if(x^2==4*A*e^2,next);my(s=t+(2*e*y+D*x+2*B*e^2)/(x^2-4*A*e^2),k=ap(s));inspect(h,k,i,j,r)))))}
inspect(h,k,i,j,r)={my(x=(h+k)/2,y=(h-k)/2,V=[1+x,1-k,1+y,1-h,1,1+h,1-y,1+k,1-x]);if(#Set(V)<9,return());my(d=poldegree(lcm(denominator(h),denominator(k))));forstep(a=3,9,2,if(a==5,next);my(F=factor(V[a]),b=0);for(l=1,matsize(F)[1],if(F[l,2]%2,b+=poldegree(F[l,1])));print([i,j,r,a,d,b+b%2]))}
run(t,2)
