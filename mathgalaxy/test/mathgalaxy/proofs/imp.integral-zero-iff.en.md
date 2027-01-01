# imp.integral-zero-iff · implication · draft translation

prop.nonnegative-integral-order + def.integral-simple + prop.measurable-level-sets + prop.measure-basic + def.ae ⇒ prop.integral-zero-iff

Taking a countable union of level sets

Let $f$ be nonnegative and measurable. If $f=0$ almost everywhere, invariance of nonnegative integration on null sets gives $\int f=0$. Conversely suppose $\int f=0$. For every $n\ge1$ choose the measurable set $A_n=\{f>1/n\}$. By $\frac1n\chi_{A_n}\le f$, the simple integral and monotonicity of the nonnegative integral,

$$\frac1n\mu(A_n)\le\int f\,d\mu=0,$$

so every $A_n$ is null. But $\{f>0\}=\bigcup_{n\ge1}A_n$ is a countable union of null sets and hence null. Therefore $f=0$ almost everywhere.

[Chinese original](./imp.integral-zero-iff.md)
