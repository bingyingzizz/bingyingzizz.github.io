# imp.q23-circle-area-average · implication · reviewed translation

The map $(\rho,\theta)\mapsto a+\rho e^{i\theta}$ sends $(0,r)\times(0,2\pi)$ diffeomorphically onto the open set obtained by removing one radius from $B(a,r)$. Its Jacobian determinant is $\rho$, and the omitted radius has area zero. Since the closed disk $\overline{B(a,r)}$ is bounded and closed, it is compact by `cor.heine-borel`; by `thm.evt` the function $u$ is bounded on it. Hence the relevant integrals are absolutely convergent, allowing the use of `thm.change-of-variables-manifold` and `thm.fubini-tonelli`. Assume the equality holds for every radius $\rho\in(0,r)$. Multiplying both sides by $2\pi\rho$ and integrating in $\rho$ gives

> continued in proofs/imp.q23-circle-area-average.en.3.md
