# imp.lusin · implication · draft translation

**② Continuous approximation.** Extend the truncated function by zero outside the interval; it is integrable on the real line. By `thm.approximation-L1`, for every $k$ there is a continuous function $g_k$ (restricted to $[a,b]$) satisfying $\int|f_M-g_k|<4^{-k}\varepsilon/8$. Set $A_k=\{|f_M-g_k|\ge2^{-k}\}$. Integrating the inequality $2^{-k}\chi_{A_k}\le |f_M-g_k|$ gives $m(A_k)\le2^{k}\int|f_M-g_k|\le2^{-k}\varepsilon/8$. Let $G_j=\bigcup_{k\ge j}A_k$, $m(G_j)\le2^{1-j}\varepsilon/8$; take $j=1$ to obtain $m(G_1)\le\varepsilon/4$.

> continued in proofs/imp.lusin.en.4.md
