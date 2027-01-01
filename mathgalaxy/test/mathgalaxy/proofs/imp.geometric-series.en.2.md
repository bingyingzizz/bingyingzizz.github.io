# imp.geometric-series · implication · draft translation

Given $\varepsilon > 0$, by `cor.archimedean-epsilon` choose $N$ such that $1/(Nh) < \varepsilon$. Since $1-q\ne0$, the partial sum identity and multiplicativity of the modulus give

$$\left|s_N-\frac{1}{1-q}\right|=\frac{|q|^{N+1}}{|1-q|}\longrightarrow0.$$

Thus by the definition of complex series in `def.series`, the series converges to $1/(1-q)$.

**$|q| \ge 1$.** If the partial sums converged to $s\in\mathbb C$, then for $n\ge1$, by `prop.complex-triangle`,

$$|q^n|=|s_n-s_{n-1}|\le |s_n-s|+|s_{n-1}-s|\longrightarrow0,$$

contradicting $|q^n|=|q|^n\ge1$. Hence the series diverges. ∎

[Chinese original](./imp.geometric-series.md)
