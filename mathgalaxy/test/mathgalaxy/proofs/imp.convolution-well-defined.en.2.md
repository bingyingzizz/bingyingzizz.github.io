# imp.convolution-well-defined · implication · draft translation

**(1)** $t\mapsto f(t)g(x-t)$ is continuous and so measurable (`cor.continuous-measurable`), and $|f(t)g(x-t)|\le\|g\|_\infty|f(t)|$, where $\|g\|_\infty<\infty$, $f\in L^1$ by `lem.schwartz-integrable-bounded`. Hence it is integrable. By the absolute-value inequality for integrals, $|(f*g)(x)|\le\int|f(t)g(x-t)|\,\mathrm{d}t\le\|g\|_\infty\int|f|=\|g\|_\infty\|f\|_1$.

> continued in proofs/imp.convolution-well-defined.en.3.md
