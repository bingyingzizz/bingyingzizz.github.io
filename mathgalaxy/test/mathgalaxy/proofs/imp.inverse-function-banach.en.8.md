# imp.inverse-function-banach · implication · draft translation

**7. $g$ is differentiable with $Dg = (Df \circ g)^{-1}$.** Fix $y_{0} \in W$, $x_{0} = g(y_{0})$, and $L := Df(x_{0})$. By step 3 it is topologically invertible, with $\|L^{-1}\| \le 2$. For $\varepsilon > 0$, choose $\delta$ so that when $\|x - x_{0}\| < \delta$, $\|f(x) - f(x_{0}) - L(x - x_{0})\| \le \varepsilon\|x - x_{0}\|$. By step 6, as $y$ approaches $y_{0}$, $x := g(y)$ approaches $x_{0}$, with $\|x - x_{0}\| \le 2\|y - y_{0}\|$. Therefore
$$\|g(y) - g(y_{0}) - L^{-1}(y - y_{0})\| = \|L^{-1}\bigl( L(x - x_{0}) - (f(x) - f(x_{0})) \bigr)\| \le 2\varepsilon\|x - x_{0}\| \le 4\varepsilon\|y - y_{0}\|.$$
so $Dg(y_{0}) = L^{-1} = Df(g(y_{0}))^{-1}$.

> continued in proofs/imp.inverse-function-banach.en.9.md
