# imp.banach-algebra-neumann · implication · draft translation

By submultiplicativity in `def.banach-algebra` and the assumption $\|1\|=1$, we have $\|u^k\|\le\|u\|^k$ for $k\ge0$. Convergence of the real series in `thm.geometric-series` gives the tail estimate
$$\left\|\sum_{k=m}^{n}u^k\right\|\le\sum_{k=m}^{n}\|u\|^k\longrightarrow0\quad(m,n\to\infty).$$
By completeness the partial sums converge to $v$, with $\|v\|\le (1-\|u\|)^{-1}$. Put $s_n=\sum_{k=0}^{n-1}u^k$. Associativity and distributivity give
$$(1-u)s_n=s_n(1-u)=1-u^n.$$
Since $\|u^n\|\to0$, passing to the limit using `prop.banach-product-continuous` gives $(1-u)v=v(1-u)=1$. Both identities hold, so $v=(1-u)^{-1}$.
If $b$ is invertible, take $u=b^{-1}h$. Then $b-h=b(1-u)$, so $b-h$

> continued in proofs/imp.banach-algebra-neumann.en.3.md
