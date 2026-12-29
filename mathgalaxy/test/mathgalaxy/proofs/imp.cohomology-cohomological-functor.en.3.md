# imp.cohomology-cohomological-functor · implication · draft translation

**Identify the connecting homomorphism.** Denote cocycle inclusions by $j_X:Z^n(X)\to X^n$ and $j_Y:Z^n(Y)\to Y^n$, and quotient morphisms by $q_X:Z^n(X)\to H^n(X)$ and $q_Y:Z^n(Y)\to H^n(Y)$. Take $T=Z^n(X)$, $t=1_T$, $\ell=(j_X,0):T\to X^n\oplus Y^{n-1}=M(u)^{n-1}$, and $k=Z^n(u):T\to Z^n(Y)$. Then $\pi\ell=j_X=j_Xt$. Moreover by the differential of `def.mapping-cone`,
$$d\ell=(-d_Xj_X,\ u^nj_X)=(0,\ j_YZ^n(u))=\iota j_Yk.$$
so both conditions of the theorem are satisfied, giving $\delta q_X=q_YZ^n(u)=H^n(u)q_X$. Since $q_X$ is epic, $\delta=H^n(u)$. Substitute into the exact segment above to obtain the desired result.

> continued in proofs/imp.cohomology-cohomological-functor.en.4.md
