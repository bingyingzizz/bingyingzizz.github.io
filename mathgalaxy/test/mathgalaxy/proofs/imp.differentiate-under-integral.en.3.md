# imp.differentiate-under-integral · implication · reviewed translation

**Differentiation.** Under (b), change every section $f(\cdot,t)$ to zero on the common measurable null set $N$, and set $g$ to zero there too. The section integrals do not change; on the null set the parameter function is identically zero, so its difference quotients and partial derivative are also zero. Then let

$$h_n(x)=\frac{f(x,t_n)-f(x,t_0)}{t_n-t_0}.$$

Apply linearity of the real integral separately to the real and imaginary parts according to the complex integral definition. Thus $h_n$ is integrable and $\int h_n\,d\mu=(F(t_n)-F(t_0))/(t_n-t_0)$. The difference quotients converge pointwise to $\partial_t f(x,t_0)$, so this limit is measurable.

> continued in proofs/imp.differentiate-under-integral.en.4.md
