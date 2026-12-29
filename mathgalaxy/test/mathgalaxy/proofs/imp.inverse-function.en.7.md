# imp.inverse-function · implication · draft translation

**Step six: $g$ is differentiable, with $Dg(y) = (Df(g(y)))^{-1}$.** For $y, y + k \in W$, write $x := g(y)$ and $x + h := g(y + k)$ (so $h = g(y+k) - g(y)$). By differentiability of $f$ at $x$,
$$k = f(x + h) - f(x) = Df(x)(h) + o(\|h\|)$$
Since $\|I-Df(x)\|\le1/2$, we have $\|Df(x)v\|\ge\|v\|/2$, so $Df(x)$ is injective, and being a map between finite-dimensional spaces of equal dimension it is bijective, with $\|Df(x)^{-1}\|\le2$. Apply $Df(x)^{-1}$ and use $\|h\|\le2\|k\|$ to obtain $h=Df(x)^{-1}k+o(\|k\|)$. This proves differentiability of the inverse and the derivative formula.

> continued in proofs/imp.inverse-function.en.8.md
