# imp.banach-chaus-cech-bound · implication · draft translation

**Gluing.** These neighborhoods form a cover; select a finite subcover $U_1,\ldots,U_r$ and its corresponding extensions. It is locally finite, so by `prop.normal-partition-unity` on the normal space $S$ choose a subordinate partition of unity $\varphi_i$. Set $g=\sum_i(\varphi_i\circ\pi_{n-1})G_i$. Since the nonnegative weights sum to one, $\|g\|\le\|f\|$. The face maps preserve the common projection, so
$$f-dg=\sum_i(\varphi_i\circ\pi_n)(f-dG_i).$$
Every point associated with a nonzero weight lies in $\pi_n^{-1}(U_i)$, so the norm of the right-hand side is at most $\|df\|+\varepsilon$. The conclusion follows by `def.k-bounded-exact`.

[Chinese original](./imp.banach-chaus-cech-bound.md)
