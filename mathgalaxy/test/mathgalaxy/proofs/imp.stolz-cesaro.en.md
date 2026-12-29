# imp.stolz-cesaro · implication · draft translation

def.sequence-limit + prop.limit-arithmetic ⇒ thm.stolz-cesaro

Telescope the summed difference inequalities

**Difference inequalities.** Write $\Delta u_n=u_{n+1}-u_n$. If $y_n$ is strictly decreasing, replace $(x_n,y_n)$ by $(-x_n,-y_n)$; quotient and difference ratios do not change. Hence assume $y_n$ strictly increasing, i.e. $\Delta y_k>0$. Suppose $\alpha,\beta\in\mathbb R$, and $\alpha\le\Delta x_k/\Delta y_k\le\beta$ whenever $k\ge N$. Multiply by $\Delta y_k$ and sum over $k=n,\ldots,m-1$, telescoping adjacent terms to obtain for every $m>n\ge N$

$$\alpha(y_m-y_n)\le x_m-x_n\le\beta(y_m-y_n).\qquad(1)$$

If only a one-sided bound is given, the corresponding side of (1) still holds.

> continued in proofs/imp.stolz-cesaro.en.2.md
