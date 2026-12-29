# imp.euler-product · implication (derived) · draft translation

def.riemann-zeta + thm.p-series + thm.geometric-series + thm.fundamental-arithmetic ⇒ thm.euler-product

Expand finite geometric sums and bound the omitted terms

Write $\sigma=\operatorname{Re}s>1$. Then $|n^{-s}|=n^{-\sigma}$, and `thm.p-series` shows that $\sum_n n^{-\sigma}$ converges. For each prime $p$ the geometric series $\sum_k p^{-k\sigma}$ converges, so $p^{-(K+1)\sigma}\to0$, and hence
$$\sum_{k=0}^{K}p^{-ks}=\frac{1-p^{-(K+1)s}}{1-p^{-s}}\longrightarrow\frac1{1-p^{-s}}\qquad(K\to\infty).$$

> continued in proofs/imp.euler-product.en.2.md
