# imp.tietze-banach · implication · draft translation

**Successive approximation.** Let $g_{0} = g$. For $g_{k}$ ($\sup_{K}\|g_{k}\| \le 2^{-k} m$), take an approximate extension $G_{k}$ so that $\|G_{k}\| \le 2^{-k} m$ and $\|g_{k} - G_{k}|_{K}\| \le 2^{-k-1} m$. Use `def.dependent-choice` to choose these approximate extensions recursively, and put $g_{k+1} = g_{k} - G_{k}|_{K}$. (There is nothing to prove when $m = 0$.) For any finite tail of the series $G = \sum_{k} G_{k}$, namely $\sum_{k=N}^L G_k$, the norm is bounded everywhere by $2^{1-N}m$. By completeness of $V$, partial sums converge pointwise, and the tail bound gives uniform convergence. Given $\varepsilon>0$, choose a partial sum whose error is less than $\varepsilon/3$, use continuity to make

> continued in proofs/imp.tietze-banach.en.5.md
