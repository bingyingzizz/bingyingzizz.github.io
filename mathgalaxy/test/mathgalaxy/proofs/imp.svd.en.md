# imp.svd · implication · draft translation

cor.hermitian-spectral + thm.spectral-matrix-real + thm.rank-nullity + thm.gram-schmidt + prop.unitary-matrix-criteria + prop.conjugate-transpose-laws + def.singular-value ⇒ thm.svd

Real symmetric and complex Hermitian spectral decompositions yield the singular value decomposition

Write $H=A^{\dagger} A$. By the conjugate-transpose rules and the standard inner-product formula, it is real symmetric or complex Hermitian, and $\langle x,Hx\rangle=\|Ax\|^2$. Thus $Hx=0$ implies $Ax=0$, and the reverse implication follows by definition. Therefore $\ker H$ and $\ker A$ agree, and rank-nullity gives $\operatorname{rank}H=r$.

> continued in proofs/imp.svd.en.2.md
