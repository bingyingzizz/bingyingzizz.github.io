# imp.constant-derivative · implication · draft translation

thm.mvt + prop.differentiable-implies-continuous + def.derivative ⇒ cor.constant-iff-zero-derivative

Lagrange's mean value theorem $\implies$ (zero derivative $\implies$ constant function)

If $f$ is constant, every difference quotient is zero, so the derivative vanishes everywhere.

Conversely, suppose $f' = 0$ throughout the interval $I$. Take any $x < y \in I$. Differentiability implies that $f$ is continuous on $[x,y]$. By Lagrange's mean value theorem there exists $\xi \in (x, y)$ such that

$$f(y) - f(x) = f'(\xi)\,(y - x) = 0$$

Hence $f(y) = f(x)$. Since $x, y$ were arbitrary, $f$ is constant on $I$. ∎

**Conclusion.**

> continued in proofs/imp.constant-derivative.en.2.md
