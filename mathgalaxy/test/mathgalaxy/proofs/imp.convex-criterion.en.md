# imp.convex-criterion · implication · draft translation

prop.convex-secant-slopes + thm.mvt + prop.derivative-monotone + prop.differentiable-implies-continuous + prop.limit-order-preservation + def.derivative + def.function-limit-onesided + def.higher-derivative ⇒ thm.convex-criterion

The mean value theorem $\implies$ the derivative criterion for convexity

For points in $I$ with $u<v$ write $R(u,v)=(f(v)-f(u))/(v-u)$.

**From convexity to the derivative.** Suppose $f$ is convex and $x<z$ lie in $I$. By the secant slope criterion, for $x<w<z$ we have $R(x,w)\le R(x,z)\le R(w,z)$. Since limits preserve order, taking the one-sided limits $w\to x^+$ and $w\to z^-$ respectively gives $f'(x)\le R(x,z)\le f'(z)$. Thus $f'$ is nondecreasing.

> continued in proofs/imp.convex-criterion.en.2.md
