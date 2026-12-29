# imp.acyclic-resolution-computation · implication · draft translation

def.f-acyclic + def.cohomology + thm.derived-long-exact + prop.left-exact-criterion + prop.left-exact-iff-R0 ⇒ prop.acyclic-resolution-computation

Cut the resolution into short exact sequences and shift dimensions successively

Write $Z^j=\ker(I^j\to I^{j+1})$, so $Z^0\cong M$, and there are short exact sequences $0\to Z^j\to I^j\to Z^{j+1}\to0$. By `prop.left-exact-criterion`, $F$ preserves kernels, so the kernel of the differential of $F(I^\bullet)$ in degree $j$ is $F(Z^j)$. Since $F(I^\bullet)$ starts in degree zero, $H^0(F(I^\bullet))\cong F(M)$, which by `prop.left-exact-iff-R0` is $R^0F(M)$.

> continued in proofs/imp.acyclic-resolution-computation.en.2.md
