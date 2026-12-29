# imp.monotone-inverse · implication · reviewed translation

For $y \in (y_1, y_2)$ we have $f(x_1) < y < f(x_2)$. The intermediate value theorem on $[x_1, x_2]$ gives $x$ with $f(x) = y$, so $y \in f(I)$.
2. **$f$ is bijective.** Strict increase gives injectivity and the definition of $f(I)$ gives surjectivity.
3. **$f^{-1}$ is increasing.** If $y_1 < y_2$ but $f^{-1}(y_1) \ge f^{-1}(y_2)$, monotonicity of $f$ would give $y_1 \ge y_2$, a contradiction.
4. **$f^{-1}$ is continuous.** Fix $y_0 = f(x_0)$ and take $\varepsilon > 0$.

If $x_0$ is interior to $I$, first reduce the tolerance if necessary so that all three points in $x_0 - \varepsilon < x_0 < x_0 + \varepsilon$ lie in $I$.

> continued in proofs/imp.monotone-inverse.en.3.md
