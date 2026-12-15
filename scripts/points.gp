f=409+580*x-282*x^2-484*x^3+9*x^4+24*x^5;
print(gcd(f,deriv(f)))
print(hyperellratpoints(f,10000))
H=Set([p[1]|p<-hyperellratpoints(f,10000)]);
print(H)
print(select(h->abs(h)!=1&&issquare(1-h)&&issquare(1+h),H))
