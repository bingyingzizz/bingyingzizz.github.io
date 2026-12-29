# imp.linf-properties · implication · draft translation

If $f\in L^1$ and $g\in L^\infty$, integrating $|fg|\le |f|\|g\|_\infty$ gives $\|fg\|_1\le\|f\|_1\|g\|_\infty<\infty$. Subtract the two sides to obtain
$$\|f\|_1\|g\|_\infty-\|fg\|_1=\int |f|(\|g\|_\infty-|g|)\,\mathrm d\mu.$$
After changing $g$ to zero on the exceptional null set, the integrand is everywhere nonnegative. By the zero integral criterion for nonnegative functions, equality holds exactly when this product is zero almost everywhere. On $\{f=0\}$ it is automatically zero, and on $\{f\ne0\}$ it precisely requires $|g|=\|g\|_\infty$ almost everywhere.

> continued in proofs/imp.linf-properties.en.3.md
