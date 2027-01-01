# imp.differentiable-continuous · implication · reviewed translation

def.derivative + def.metric-continuity + prop.complex-field + prop.complex-triangle ⇒ prop.differentiable-implies-continuous

Definition of the derivative $\implies$ differentiability implies continuity

For $x \ne x_0$,

$$f(x) - f(x_0) = \frac{f(x) - f(x_0)}{x - x_0}\,(x - x_0).$$

By differentiability there exists $r>0$ such that whenever $x\in I$ and $0<|x-x_0|<r$, the first factor differs from $f'(x_0)$ by less than one in modulus. By the triangle inequality for the modulus and multiplicativity of the modulus,

$$|f(x)-f(x_0)|\le (|f'(x_0)|+1)|x-x_0|.$$

> continued in proofs/imp.differentiable-continuous.en.2.md
