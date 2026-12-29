# imp.uniform-cauchy-criterion · implication · draft translation

If convergence is uniform, given $\varepsilon>0$, choose $N$ so that whenever $n\ge N$, for every $x$ we have $|f_n(x)-f(x)|<\varepsilon/2$. For $m,n\ge N$, the triangle inequality gives $|f_m(x)-f_n(x)|<\varepsilon$.
Conversely, fix $x$. Then $(f_n(x))$ is a real Cauchy sequence; let $f(x)$ be its limit. By the uniform Cauchy property, independently of $x$, there exists $N$ such that when $m,n\ge N$, for every $x$ we have $|f_m(x)-f_n(x)|<\varepsilon/2$. Fix $n\ge N$ and $x$, and let $m\to\infty$; this gives $|f(x)-f_n(x)|\le\varepsilon/2<\varepsilon$, hence uniform convergence.

[Chinese original](./imp.uniform-cauchy-criterion.md)
