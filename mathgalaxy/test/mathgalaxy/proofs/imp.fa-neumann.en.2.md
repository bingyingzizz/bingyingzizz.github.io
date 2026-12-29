# imp.fa-neumann · implication · draft translation

Set $u^0=I$; then $\|u^0\|\le1$, also on the zero space. By the norm estimate for composition and induction, $\|u^k\|\le\|u\|^k$ ($k\ge1$). Hence $\sum_{k\ge0}\|u^k\|\le(1-\|u\|)^{-1}$. The norm of any finite tail sum is bounded by the corresponding tail of the geometric series, so the sequence of partial sums is a Cauchy sequence. By completeness of the bounded operator space, the series converges in $B(E)$; denote its sum by $v$.
Let $s_n=\sum_{k=0}^{n-1}u^k$. Then $(I-u)s_n=s_n(I-u)=I-u^n$. Since $\|u^n\|\to0$, continuity of multiplication gives, on passing to the limit, $(I-u)v=v(I-u)=I$. Therefore $v=(I-u)^{-1}$, and $\|v\|\le(1-\|u\|)^{-1}$. Summing the tails also yields $\|v-s_n\|\le\|u\|^n/(1-\|u\|)$.

> continued in proofs/imp.fa-neumann.en.3.md
