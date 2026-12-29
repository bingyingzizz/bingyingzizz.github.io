# imp.dirichlet-euler-product · implication · draft translation

Write $\sigma=\operatorname{Re}s>1$ and $z_p=\chi(p)p^{-s}$. By `prop.dirichlet-multiplicative` we have $|\chi(m)|\le1$, so the sum of the absolute values of the series terms is bounded by $\zeta(\sigma)$, which is finite by `thm.p-series`. By `thm.absolute-implies-convergent` the complex series defining $L(s,\chi)$ converges. Also $|z_p|\le p^{-\sigma}<1$. The geometric series $\sum_k p^{-k\sigma}$ converges, so $z_p^{K+1}\to0$, and therefore
$$\sum_{k=0}^{K}z_p^k=\frac{1-z_p^{K+1}}{1-z_p}\longrightarrow\frac1{1-z_p}\qquad(K\to\infty).$$

> continued in proofs/imp.dirichlet-euler-product.en.3.md
