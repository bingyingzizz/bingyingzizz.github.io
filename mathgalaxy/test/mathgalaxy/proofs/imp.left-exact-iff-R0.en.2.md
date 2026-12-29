# imp.left-exact-iff-R0 · implication · draft translation

**Constructing the comparison morphism.** For each $M$, choose an injective resolution starting in degree zero:
$$0\to M\xrightarrow{a_M}I_M^0\xrightarrow{d_M^0}I_M^1\to\cdots.$$
Such a resolution is obtained by successively embedding the object and its successive cokernels into injective objects. By `def.right-derived-functor`, the degree-minus-one term is zero, so
$$R^0F(M)=\ker F(d_M^0),\qquad k_M:R^0F(M)\hookrightarrow F(I_M^0).$$
Since $F(d_M^0)F(a_M)=F(0)=0$, by `def.kernel-cokernel` there is a unique morphism $\eta_M:F(M)\to R^0F(M)$ satisfying $k_M\eta_M=F(a_M)$.

> continued in proofs/imp.left-exact-iff-R0.en.3.md
