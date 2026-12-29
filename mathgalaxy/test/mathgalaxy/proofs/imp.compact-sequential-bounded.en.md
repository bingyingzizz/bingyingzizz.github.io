# imp.compact-sequential-bounded · implication · draft translation

thm.metric-compact-equiv + def.metric-continuity ⇒ prop.continuous-bounded-on-compact

Ruling out an unbounded sequence of function values by sequential compactness

If $f$ is unbounded, for every positive integer $n$ choose $x_n\in X$ such that $|f(x_n)|>n$. By `thm.metric-compact-equiv`, there is a subsequence $x_{n_k}\to x\in X$. In `def.metric-continuity` take $\varepsilon=1$, obtaining $\delta>0$. For sufficiently large $k$, we have $d(x_{n_k},x)<\delta$, and hence
$$n_k<|f(x_{n_k})|\le |f(x)|+|f(x_{n_k})-f(x)|<|f(x)|+1.$$
This contradicts $n_k\ge k$.

[Chinese original](./imp.compact-sequential-bounded.md)
