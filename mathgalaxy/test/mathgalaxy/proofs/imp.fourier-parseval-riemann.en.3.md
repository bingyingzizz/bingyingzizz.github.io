# imp.fourier-parseval-riemann · implication · draft translation

Given $\varepsilon>0$, use `prop.trigonometric-polynomial-l2-density` to choose a trigonometric polynomial $T$ with frequencies in $[-K,K]$ such that $\|f-T\|<\varepsilon$. For every $N\ge K$, `prop.fourier-partial-sum-best-approximation` gives $\|f-S_Nf\|\le\|f-T\|<\varepsilon$. In the best approximation identity then take $T=0$ to obtain
$$\|f\|^2=\|f-S_Nf\|^2+\sum_{|k|\le N}|a_k|^2.$$
Let $N\to\infty$ to obtain Parseval's identity. The convergence proved is mean-square convergence, not whether $S_Nf$ converges at a specified point to the prescribed $f(x)$.

[Chinese original](./imp.fourier-parseval-riemann.md)
