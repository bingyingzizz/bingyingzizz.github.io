# imp.mean-value-multi · implication · draft translation

thm.mvt + thm.chain-rule-multi + thm.cauchy-schwarz + def.bounded-operator ⇒ thm.mean-value-multi

The one-variable mean value theorem and the chain rule $\implies$ the multivariable mean value theorem

**Equality version (target $\mathbb{R}$):** Set $\gamma(t) := a + th$ ($t \in [0, 1]$) and $\varphi := f \circ \gamma$. By the chain rule, $\varphi$ is differentiable on $(0,1)$, and

$$\varphi'(t) = Df(a + th)(h)$$

By the one-variable mean value theorem (`thm.mvt`), there exists $\theta \in (0,1)$ such that $\varphi(1) - \varphi(0) = \varphi'(\theta)$, i.e. $f(a+h) - f(a) = Df(a + \theta h)(h)$. ∎

> continued in proofs/imp.mean-value-multi.en.2.md
