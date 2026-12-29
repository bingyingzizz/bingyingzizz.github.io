# imp.cauchy-subsequence-limit · implication · draft translation

def.metric-space + def.metric-convergence + def.complete ⇒ prop.cauchy-subsequence-limit

Compare tail terms using the triangle inequality

Given $\varepsilon>0$, if $x_n\to x$, choose $N$ such that when $n\ge N$ we have $d(x_n,x)<\varepsilon/2$. By the triangle inequality, for $m,n\ge N$, $d(x_m,x_n)\le d(x_m,x)+d(x,x_n)<\varepsilon$; hence the sequence is Cauchy.

Now suppose $(x_n)$ is Cauchy and its subsequence satisfies $x_{n_k}\to x$. Choose $N$ so that terms with both indices at least $N$ are less than $\varepsilon/2$ apart. Then fix $n_k\ge N$ such that $d(x_{n_k},x)<\varepsilon/2$. Hence for $n\ge N$ we have $d(x_n,x)\le d(x_n,x_{n_k})+d(x_{n_k},x)<\varepsilon$.

[Chinese original](./imp.cauchy-subsequence-limit.md)
