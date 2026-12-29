# imp.taylor-peano · implication · draft translation

thm.lhopital + def.derivative + def.higher-derivative + thm.derivative-rules + prop.differentiable-implies-continuous + def.factorial ⇒ prop.taylor-peano

L'Hôpital's rule $\implies$ the Peano remainder

Write $R(x) := f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^{k}$. We must prove $R(x) = o((x - x_0)^{n})$, that is,

$$\lim_{x \to x_0} \frac{R(x)}{(x - x_0)^{n}} = 0$$

> continued in proofs/imp.taylor-peano.en.2.md
