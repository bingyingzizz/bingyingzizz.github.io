# imp.uniform-dirichlet-test · implication · draft translation

lem.abel-summation + thm.uniform-cauchy-series + def.uniform-convergence + thm.triangle ⇒ thm.uniform-dirichlet-test

Estimating tails by summation by parts and applying the uniform Cauchy criterion

Write $S_n=\sum_{k=1}^{n}u_k$. Fix $n>m\ge1$ and $x\in X$. Suppress $x$ in the notation. For $m\le k\le n$ put $B_k=\sum_{j=m+1}^{k}u_j$, with $B_m=0$. In `lem.abel-summation` take $a_k=0$ for $k\le m$, $a_k=u_k$ for $k>m$ and $b_k=v_k$ to obtain

$$\sum_{k=m+1}^{n}u_kv_k=B_nv_n-\sum_{k=m+1}^{n-1}B_k(v_{k+1}-v_k).$$

> continued in proofs/imp.uniform-dirichlet-test.en.2.md
