# imp.fa-riesz-adjoint · implication · draft translation

**Existence.** Fix $x\in K$ and let $\varphi_x(y):=\langle u(y),x\rangle_K$. The inner product is linear in the first variable, so this is a linear functional of $y$. By the Cauchy–Schwarz inequality and the definition of the operator norm, $|\varphi_x(y)|\le\|uy\|\,\|x\|\le\|u\|\,\|x\|\,\|y\|$; continuity of bounded linear maps gives $\varphi_x\in H^*$. By the Riesz representation theorem there exists a unique $z\in H$ such that $\varphi_x(y)=\langle y,z\rangle_H$. Set $u^*(x):=z$; then
$$\langle u^*(x),y\rangle_H=\overline{\langle y,z\rangle_H}=\overline{\langle u(y),x\rangle_K}=\langle x,u(y)\rangle_K.$$

> continued in proofs/imp.fa-riesz-adjoint.en.3.md
