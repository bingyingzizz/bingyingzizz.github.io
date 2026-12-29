# imp.bounded-gives-lq · implication · draft translation

If $\mu(A) > 0$, in the semifinite case take $B\subseteq A$ and $0<\mu(B)<\infty$; if $\{g\ne0\}$ is sigma-finite, $A=\bigcup_k(A\cap F_k)$ ($\mu(F_k)<\infty$) and some $A\cap F_k$ has measure in $(0,\infty)$, so take it as $B$. Put $f = \mu(B)^{-1} \chi_B s$. Then $\|f\|_1 = 1$, and $f$ is a bounded measurable function of finite-measure support to which Step 1 applies, whereas $\int fg = \mu(B)^{-1}\int_B|g| \ge M(g) + \varepsilon$, contradicting $|\int fg|\le M(g)$.

Therefore $\mu(A) = 0$ for each $\varepsilon$, i.e. $\|g\|_\infty \le M(g)$. The reverse inequality follows by integrating $|fg|\le\|g\|_\infty |f|$, valid almost everywhere.
∎

[Chinese original](./imp.bounded-gives-lq.md)
