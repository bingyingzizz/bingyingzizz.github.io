# imp.finite-integral-positive-set · implication · draft translation

def.sigma-finite-measure + prop.measurable-level-sets + prop.nonnegative-integral-order + def.integral-simple ⇒ prop.finite-integral-positive-set

Decompose the positive set into countably many level sets

Suppose $f\in L^+$ and $\int f<\infty$. For each $n\ge1$, take the measurable set $A_n=\{f>1/n\}$. We have $\frac1n\chi_{A_n}\le f$, hence $\mu(A_n)\le n\int f<\infty$. Since $\{f>0\}=\bigcup_{n\ge1}A_n$, the set is a countable union of finite-measure sets, hence sigma-finite.

[Chinese original](./imp.finite-integral-positive-set.md)
