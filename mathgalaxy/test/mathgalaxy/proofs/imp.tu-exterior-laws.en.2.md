# imp.tu-exterior-laws · implication · draft translation

Real-linearity follows from the real-linearity of partial differentiation. By bilinearity it suffices to take $\alpha=f\,\mathrm dx^I$ and $\beta=g\,\mathrm dx^J$, where $|I|=k$. Wedge products of coordinate differentials are reordered with fixed signs and vanish when an index is repeated. Thus for coefficients of class $C^1$ we have
$$\begin{aligned}
\mathrm d(\alpha\wedge\beta)
&=(g\,\mathrm df+f\,\mathrm dg)\wedge\mathrm dx^I\wedge\mathrm dx^J\\
&=\mathrm d\alpha\wedge\beta+(-1)^k\alpha\wedge\mathrm d\beta.
\end{aligned}$$
In the second term, moving $\mathrm dg$ after $\mathrm dx^I$ gives, by `prop.exterior-graded-product`, the sign $(-1)^k$.

> continued in proofs/imp.tu-exterior-laws.en.3.md
