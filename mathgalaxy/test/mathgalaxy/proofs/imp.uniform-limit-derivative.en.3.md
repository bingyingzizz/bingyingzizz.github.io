# imp.uniform-limit-derivative · implication · draft translation

$$\left|\frac{f_n(x+h)-f_n(x)}h-g(x)\right|\le\|f_n'-g\|_\infty+\sup_{t\in[a,b],\,|t-x|\le |h|}|g(t)-g(x)|.$$

First fix $h$ and let $n\to\infty$. Only the supremum remains on the right, while the left becomes the absolute difference between the difference quotient of $f$ and $g(x)$. Now let $h\to0$; by continuity of $g$ at $x$, the supremum tends to zero, so $f'(x)=g(x)$.

Uniform convergence of the derivatives together with convergence of the function values at a single point ensures uniform convergence of the functions. When differentiating, estimate the error over the whole small interval. The mean value points need not converge as $n$ increases.

[Chinese original](./imp.uniform-limit-derivative.md)
