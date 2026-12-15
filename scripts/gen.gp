g=1+(1+j)*w;A=1+(1-j)*(1+w)*x-j*g*x^2;B=1+(1-j)*w*x+g*x^2;L=1-x;M=1-j*x;
V=[A^4*L^4-B^4*M^4,x^2*A^4*M^4,x^2*B^4*L^4,x^2*A^2*B^2*L^2*M^2,x^4*(A^4*L^4-B^4*M^4)];
H=matrix(13,5,i,k,polcoef(V[k],i+1));
print("ring R=0,(j,w,h),dp;ideal I=h*j*(j-1)*w*(w+1)*(1+(1+j)*w)-1;")
for(i=4,7,for(q=i+1,10,z=matdet(matrix(5,5,l,k,H[if(l==5,q,if(l==4,i,l)),k]));print("I=I+ideal(",z,");I=std(I);")))
print("option(redSB);std(I);quit;")
