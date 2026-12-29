# imp.uniform-abel-dirichlet · implication · draft translation

lem.abel-summation + thm.uniform-cauchy-series + thm.triangle ⇒ thm.uniform-abel-dirichlet

Estimate tails by summation by parts, then apply the uniform Cauchy criterion

Fix $n>m\ge1$ and $x\in X$. Suppress $x$ in the notation. For $m\le k\le n$ put $B_k=\sum_{j=m+1}^{k}u_j$, with $B_m=0$. In `lem.abel-summation` take $a_k=0$ for $k\le m$, $a_k=u_k$ for $k>m$ and $b_k=v_k$ to obtain

$$\sum_{k=m+1}^{n}u_kv_k=B_nv_n-\sum_{k=m+1}^{n-1}B_k(v_{k+1}-v_k).$$

Suppose $|B_k|\le\beta$ for $m<k\le n$. Since $(v_k)$ is monotone, the differences $v_{k+1}-v_k$ are either all nonnegative or all nonpositive, so $\sum_{k=m+1}^{n-1}|v_{k+1}-v_k|=|v_n-v_{m+1}|$. By `thm.triangle`,

> continued in proofs/imp.uniform-abel-dirichlet.en.2.md
