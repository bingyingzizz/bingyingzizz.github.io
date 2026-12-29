# imp.series-product · implication · reviewed translation

Put $T_N=\sum_{k=0}^N c_k=\sum_{m+n\le N}a_mb_n$ with $m,n\ge0$, rearranging only finitely many terms. Take $M=\lfloor N/2\rfloor$. The square $0\le m,n\le M$ lies in the triangle $m+n\le N$ and contributes $A_MB_M$. Every remaining term satisfies $m>M$ or $n>M$. The finite triangle inequality, multiplicativity of the modulus and distributivity for finite sums give

$$|T_N-A_MB_M|\le V\sum_{m>M}|a_m|+U\sum_{n>M}|b_n|\longrightarrow0.$$

Since $A_MB_M\to AB$, we have $T_N\to AB$. Also

$$\sum_{k=0}^N|c_k|\le \sum_{m+n\le N}|a_m b_n|\le \left(\sum_{m=0}^N|a_m|\right)\left(\sum_{n=0}^N|b_n|\right)\le UV.$$

> continued in proofs/imp.series-product.en.4.md
