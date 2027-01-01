# imp.gaussian-approximate-identity-uniform · implication · draft translation

This satisfies the absolute-integrability condition in `def.convolution-pointwise`. After changing variables, mass one and integral linearity give

$$(f*K_\delta)(x)-f(x)=\int_{\mathbb R}K_\delta(t)(f(x-t)-f(x))\,dt.$$

Given $\varepsilon>0$, uniform continuity gives $\eta>0$ such that $|f(x-t)-f(x)|<\varepsilon$ for all $x$ whenever $|t|<\eta$. By `prop.integral-abs-ineq`,

$$|(f*K_\delta)(x)-f(x)|\le\varepsilon+2M\int_{|t|\ge\eta}K_\delta(t)\,dt.$$

> continued in proofs/imp.gaussian-approximate-identity-uniform.en.3.md
