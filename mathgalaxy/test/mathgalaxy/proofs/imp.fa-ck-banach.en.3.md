# imp.fa-ck-banach · implication · draft translation

Fix $x\in K$. First choose $n$ such that the error at each point is less than $\varepsilon/3$; then by continuity of $f_n$ choose a neighborhood of $x$ in which every $y$ satisfies $d(f_n(x),f_n(y))<\varepsilon/3$. The triangle inequality gives $d(f(x),f(y))<\varepsilon$. Hence $f\in C(K,E)$; taking the supremum in the preceding uniform estimate yields $\Delta(f_n,f)\to0$. If $E$ is a Banach space, the uniform metric is induced by the uniform norm, so the resulting normed space is also complete.

First take pointwise limits; then prove continuity using an error bound independent of the point. Once the limit function is shown to belong to the space of continuous maps, convergence in that space follows.

[Chinese original](./imp.fa-ck-banach.md)
