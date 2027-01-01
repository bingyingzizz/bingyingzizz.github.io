# imp.abel-dirichlet · implication · draft translation

**Dirichlet's test.** For $b_n$ nonincreasing and tending to zero, apply the finite identity of `lem.abel-summation` directly to estimate the tails. Suppose $|A_n|\le M$ and $b_n\downarrow0$. For $n>m$ substitute $a_k=A_k-A_{k-1}$ into the block sum to obtain $\sum_{k=m+1}^{n}a_kb_k=\sum_{k=m+1}^{n}A_kb_k-\sum_{k=m}^{n-1}A_kb_{k+1}$. Separate the two endpoint terms $A_nb_n$ and $A_mb_{m+1}$ to get
$$\sum_{k=m+1}^{n}a_kb_k=A_nb_n-A_mb_{m+1}+\sum_{k=m+1}^{n-1}A_k(b_k-b_{k+1}),$$
Hence
$$\Bigl|\sum_{k=m+1}^{n}a_kb_k\Bigr|\le M\Bigl(b_n+b_{m+1}+\sum_{k=m+1}^{n-1}(b_k-b_{k+1})\Bigr)=2Mb_{m+1}\to0\qquad(m\to\infty).$$
The Cauchy criterion (`thm.cauchy-criterion-series`) now gives

> continued in proofs/imp.abel-dirichlet.en.3.md
