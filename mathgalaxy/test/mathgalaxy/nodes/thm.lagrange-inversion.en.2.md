# Lagrange inversion　`thm.lagrange-inversion`
English entry · root `../`
[in graph](../#n=thm.lagrange-inversion)　·　[Chinese page (authoritative)](./thm.lagrange-inversion.md)

## Statement · **reviewed**
Let $R$ be a commutative ring and let $\varphi(t) = \sum_{n \ge 0} \varphi_n t^n\in R[[t]]$. The equation
$$w = x\,\varphi(w)$$
has a unique solution $w(x) = \sum_{n \ge 1} w_n x^n\in xR[[x]]$. For every $H\in R[[t]]$ and $n \ge 1$,
$$n\,[x^n]\,H(w(x)) = [t^{n-1}]\,H'(t)\,\varphi(t)^n .$$
If $n$ is invertible in $R$ (for example, if $R$ is a $\mathbb{Q}$-algebra), this gives the inversion formulas
$$[x^n]\,H(w(x)) = \frac{1}{n}\,[t^{n-1}]\,H'(t)\,\varphi(t)^n ,\qquad [x^n]\,w(x) = \frac{1}{n}\,[t^{n-1}]\,\varphi(t)^n .$$

> continued in nodes/thm.lagrange-inversion.en.3.md
