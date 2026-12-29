# imp.fa-riesz-adjoint · implication · draft translation

**Linearity.** We have $\varphi_{ax+bx'}(y)=\langle uy,ax+bx'\rangle=\bar a\langle uy,x\rangle+\bar b\langle uy,x'\rangle=\langle y,au^*x+bu^*x'\rangle$ (conjugate-linearity in the second variable), so uniqueness of representation gives $u^*(ax+bx')=au^*x+bu^*x'$.

**Boundedness and norm.** Since $\|u^*x\|=\|\varphi_x\|\le\|u\|\,\|x\|$, we have $\|u^*\|\le\|u\|$. On the other hand, $\|uy\|^2=\langle uy,uy\rangle=|\langle u^*(uy),y\rangle|\le\|u^*(uy)\|\,\|y\|\le\|u^*\|\,\|uy\|\,\|y\|$. If $uy\ne0$, cancel $\|uy\|$ to obtain $\|uy\|\le\|u^*\|\,\|y\|$. This estimate also holds when $uy=0$, so $\|u\|\le\|u^*\|$.

> continued in proofs/imp.fa-riesz-adjoint.en.4.md
