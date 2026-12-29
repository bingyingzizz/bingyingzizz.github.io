# imp.fa-polarization-parallelogram · implication · draft translation

*Complex case.* Set $\langle x,y\rangle:=B(x,y)+iB(x,iy)$, the right-hand side of the polarization formula $\frac14\sum_{k=0}^3i^k\|x+i^ky\|^2$. Since $\|ix\|=\|x\|$, $B(ix,iy)=B(x,y)$. Therefore
- $\langle x,x\rangle=B(x,x)+iB(x,ix)=\|x\|^2$ (in $B(ix,iy)=B(x,y)$, take $y=ix$ to obtain $B(x,ix)=B(ix,-x)=-B(ix,x)=-B(x,ix)$, which is thus $0$);
- it is additive and real-homogeneous in the first variable; $\langle ix,y\rangle=B(ix,y)+iB(ix,iy)=-B(x,iy)+iB(x,y)=i\langle x,y\rangle$, so it is complex-linear;
- $\langle y,x\rangle=B(y,x)+iB(y,ix)=B(x,y)-iB(x,iy)=\overline{\langle x,y\rangle}$ (using $B(y,ix)=B(ix,y)=-B(x,iy)$); hence 

> continued in proofs/imp.fa-polarization-parallelogram.en.5.md
