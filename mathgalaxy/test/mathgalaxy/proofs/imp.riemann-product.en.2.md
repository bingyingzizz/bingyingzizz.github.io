# imp.riemann-product · implication · draft translation

Choose $C\ge1$ to bound both $|f|,|g|$, so $|fg|\le C^2$. In any subinterval $I$, adding and subtracting $f(x)g(y)$ yields
$|f(x)g(x)-f(y)g(y)|\le C(|g(x)-g(y)|+|f(x)-f(y)|).$
Taking the supremum over $x,y\in I$ gives $\omega_I(fg)\le C(\omega_I(f)+\omega_I(g))$. Given $\varepsilon>0$ choose partitions so that the gaps between upper and lower sums of $f,g$ are each less than $\varepsilon/(2C)$. Pass to a common refinement; both gaps remain below this bound. Multiply the oscillation inequality by subinterval lengths and sum to see the product's gap between upper and lower sums is less than $\varepsilon$. The integrability criterion gives the conclusion.

[Chinese original](./imp.riemann-product.md)
