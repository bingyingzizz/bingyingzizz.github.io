# imp.uniform-cauchy-series · implication · draft translation

thm.cauchy-criterion + def.uniform-convergence + prop.limit-arithmetic + thm.triangle + prop.limit-order-preservation ⇒ thm.uniform-cauchy-series

Constructing the limit pointwise and then estimating the tails uniformly

Observe that $\sum_{k=m+1}^{n}u_k=S_n-S_m$.

**Necessity.** Suppose $S_n\to S$ uniformly. Given $\varepsilon>0$ choose $N$ so that for $n\ge N$ and every $x$ we have $|S_n(x)-S(x)|<\varepsilon/2$. Then for $n>m\ge N$ the triangle inequality gives $|S_n(x)-S_m(x)|<\varepsilon$.

> continued in proofs/imp.uniform-cauchy-series.en.2.md
