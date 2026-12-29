# imp.higher-derivative · implication · draft translation

**Induction.** Take $\varphi = f|_{\partial\Omega}$. The Cauchy integral formula gives $f = \dfrac{1}{2\pi i}G_{1}$. Suppose $f^{(n)} = \dfrac{n!}{2\pi i}G_{n+1}$. By the lemma $f^{(n)}$ is complex differentiable and $f^{(n+1)} = \dfrac{n!}{2\pi i}(n+1)G_{n+2} = \dfrac{(n+1)!}{2\pi i}G_{n+2}$, i.e.
$$f^{(n)}(z) = \frac{n!}{2\pi i}\oint_{\partial\Omega}\frac{f(\zeta)}{(\zeta - z)^{n+1}}\,\mathrm{d}\zeta .$$

Only continuity of the function on the boundary is used here, following from holomorphicity in a neighborhood of the boundary.

[Chinese original](./imp.higher-derivative.md)
