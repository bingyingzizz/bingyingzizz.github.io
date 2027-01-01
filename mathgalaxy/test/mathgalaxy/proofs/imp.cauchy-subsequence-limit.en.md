# imp.cauchy-subsequence-limit · implication · draft translation

def.metric-space + def.metric-convergence + def.complete ⇒ prop.cauchy-subsequence-limit

Compare tail terms using the triangle inequality

Let $\varepsilon>0$ be given. If $x_n\to x$, choose $N$ such that for $n\ge N$ we have $d(x_n,x)<\varepsilon/2$. By the triangle inequality, for $m,n\ge N$ we have $d(x_m,x_n)\le d(x_m,x)+d(x,x_n)<\varepsilon$, so the sequence is Cauchy.

> continued in proofs/imp.cauchy-subsequence-limit.en.2.md
