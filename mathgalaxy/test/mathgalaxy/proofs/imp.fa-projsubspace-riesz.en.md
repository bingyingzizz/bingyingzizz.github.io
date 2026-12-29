# imp.fa-projsubspace-riesz · implication · draft translation

thm.projection-subspace + thm.cauchy-schwarz + def.dual-banach + prop.operator-norm + def.conjugate-vector-space ⇒ thm.riesz-hilbert

Constructing the representing vector in the orthogonal complement of the kernel

If $\varphi=0$, take $y=0$. Otherwise, by continuity, $E=\ker\varphi$ is a proper closed subspace. Choose $w\notin E$ and use the orthogonal projection onto the closed subspace to set $z=w-P_Ew\in E^\perp$. Since $P_Ew\in E$, we have $\varphi(z)=\varphi(w)\ne0$. Given $x\in H$, let $\lambda=\varphi(x)/\varphi(z)$; then $e=x-\lambda z\in E$. Hence $H=E\oplus\operatorname{span}\{z\}$.

> continued in proofs/imp.fa-projsubspace-riesz.en.2.md
