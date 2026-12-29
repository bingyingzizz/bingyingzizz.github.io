# imp.fa-riesz-laxmilgram · implication · draft translation

thm.riesz-hilbert + thm.projection-subspace + thm.cauchy-schwarz + thm.linear-continuous-bounded + def.hilbert-space + prop.operator-norm + prop.cauchy-subsequence-limit ⇒ thm.lax-milgram

Construct the operator by Riesz representation and establish surjectivity by the lower bound and orthogonal decomposition

**Existence and bound.** Fix $y$. The functional $\varphi_y(x)=L(x,y)$ is linear in $x$, and $|\varphi_y(x)|\le M\|y\|\,\|x\|$; continuity of bounded linear maps gives $\varphi_y\in H^*$. By the Riesz representation theorem there exists a unique $Ay$ such that $L(x,y)=\langle x,Ay\rangle$, with $\|Ay\|=\|\varphi_y\|\le M\|y\|$.

> continued in proofs/imp.fa-riesz-laxmilgram.en.2.md
