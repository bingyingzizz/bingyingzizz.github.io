# imp.convolution-well-defined · implication · reviewed translation

**(1)** The function $t\mapsto f(t)g(x-t)$ is continuous, hence measurable by `cor.continuous-measurable`. Moreover, $|f(t)g(x-t)|\le\|g\|_\infty|f(t)|$, where $\|g\|_\infty<\infty$ and $f\in L^1$ follow from `lem.schwartz-integrable-bounded`. This makes the integrand integrable. The absolute value inequality for integrals gives $|(f*g)(x)|\le\int|f(t)g(x-t)|\,\mathrm{d}t\le\|g\|_\infty\int|f|=\|g\|_\infty\|f\|_1$.

> continued in proofs/imp.convolution-well-defined.en.3.md
