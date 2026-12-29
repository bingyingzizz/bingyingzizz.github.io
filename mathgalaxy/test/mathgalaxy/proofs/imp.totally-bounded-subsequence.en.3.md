# imp.totally-bounded-subsequence · implication · draft translation

**Converse.** If $X$ is not totally bounded, choose $\varepsilon>0$ such that no finite collection of balls of radius $\varepsilon$ covers $X$. By `ax.choice`, on the set of all nonempty subsets of $X$ fix a choice function $c$. Starting from the empty sequence, recursively define

$$A_n=X\setminus\bigcup_{j=1}^{n}B(x_j,\varepsilon),\qquad x_{n+1}=c(A_n).$$

Here $A_0=X$, and each $A_n$ is nonempty because otherwise a finite ball cover would exist. When $i<j$, $x_j\in A_{j-1}$, so $d(x_i,x_j)\ge\varepsilon$. Every tail of every subsequence has the same separation bound, so no Cauchy subsequence exists.

> continued in proofs/imp.totally-bounded-subsequence.en.4.md
