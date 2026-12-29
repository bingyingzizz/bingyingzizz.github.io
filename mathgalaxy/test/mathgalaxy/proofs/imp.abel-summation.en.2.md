# imp.abel-summation · implication · reviewed translation

**Identity.** From $a_k=A_k-A_{k-1}$ with $A_0=0$ we get
$$\sum_{k=1}^{n}a_kb_k=\sum_{k=1}^{n}(A_k-A_{k-1})b_k=\sum_{k=1}^{n}A_kb_k-\sum_{k=1}^{n-1}A_kb_{k+1}=A_nb_n-\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$
**Dirichlet’s test.** Suppose $|A_n|\le M$ and $b_n\downarrow0$. For $n>m$ substitute $a_k=A_k-A_{k-1}$ into the block sum to obtain $\sum_{k=m+1}^{n}a_kb_k=\sum_{k=m+1}^{n}A_kb_k-\sum_{k=m}^{n-1}A_kb_{k+1}$. Separate the two endpoint terms $A_nb_n$ and $A_mb_{m+1}$ to get
$$\sum_{k=m+1}^{n}a_kb_k=A_nb_n-A_mb_{m+1}+\sum_{k=m+1}^{n-1}A_k(b_k-b_{k+1}),$$
Hence


> continued in proofs/imp.abel-summation.en.3.md
