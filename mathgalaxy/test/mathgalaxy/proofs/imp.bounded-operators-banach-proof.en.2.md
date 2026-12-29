# imp.bounded-operators-banach-proof · implication · draft translation

Boundedness: choose $m$ so that for $k\ge m$, $\|u_k-u_m\|<1$. Take the maximum of $\|u_m\|+1$ and the norms of the first $m$ terms to obtain $C$; then $\lVert u_k\rVert\le C$. The reverse triangle inequality gives continuity of the norm, so $\lVert ux\rVert=\lim_k\lVert u_kx\rVert\le C\lVert x\rVert$, and hence $u\in B(E,F)$.

Convergence: given $\varepsilon>0$, choose $N$ so that when $k,l\ge N$, $\lVert u_k-u_l\rVert<\varepsilon$. For any $x$ and $k\ge N$,
$$\lVert u_kx-ux\rVert=\lim_l\lVert u_kx-u_lx\rVert\le\varepsilon\lVert x\rVert ,$$
hence $\lVert u_k-u\rVert\le\varepsilon$ ($k\ge N$). Therefore $u_k\to u$. ∎

[Chinese original](./imp.bounded-operators-banach-proof.md)
