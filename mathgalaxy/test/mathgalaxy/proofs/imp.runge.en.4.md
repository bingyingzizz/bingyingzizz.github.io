# imp.runge · implication · draft translation

For $z\in\operatorname{int}S$ not on a grid line, $z$ belongs to just one square $Q_0$. For each square $Q\subset S$, $\int_{\partial Q}\frac{f(\zeta)}{\zeta-z}\,d\zeta$ is $0$ when $Q\ne Q_0$ (the integrand is holomorphic on a neighborhood of $Q$, by Cauchy–Goursat), and $2\pi i f(z)$ when $Q=Q_0$ (by the Cauchy integral formula). Summing gives
$$f(z)=\frac1{2\pi i}\int_\Gamma\frac{f(\zeta)}{\zeta-z}\,d\zeta.$$
Both sides are continuous on $z\in\operatorname{int}S\setminus\Gamma$; density supplies the points on the grid lines, so the formula holds for every $z\in K$.

> continued in proofs/imp.runge.en.5.md
