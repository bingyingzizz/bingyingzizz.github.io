# imp.bernstein-approximation · implication · draft translation

Fix $x\in[0,1]$ and write $w_k=\binom nk x^k(1-x)^{n-k}$. Evaluate polynomial expressions at endpoints in the usual way, with zero powers taken to be one. The weights are nonnegative, and by `thm.binomial`, $\sum_{k=0}^nw_k=1$. For $k\ge1$ apply $k\binom nk=n\binom{n-1}{k-1}$, and for $k\ge2$ apply $k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$; shift the indices and apply the binomial theorem again to obtain
$$\sum k w_k=nx,\qquad\sum k(k-1)w_k=n(n-1)x^2.$$
In the second identity both sides are zero when $n=1$. From $k^2=k(k-1)+k$ we get
$$\sum (k/n-x)^2 w_k=\frac{x(1-x)}n\le\frac1{4n}.$$
When $|k/n-x|\ge\delta$, each $w_k\le (k/n-x)^2w_k/\delta^2$, so the sum of these weights is at most 

> continued in proofs/imp.bernstein-approximation.en.3.md
