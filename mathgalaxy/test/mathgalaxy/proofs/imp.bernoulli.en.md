# imp.bernoulli · implication · reviewed translation

thm.induction + prop.order-rules + def.power ⇒ thm.bernoulli

Induction $\implies$ Bernoulli's inequality

For $n = 0$ we have $1 \ge 1$. For $n = 1$ both sides equal $1 + x$. Suppose the inequality holds for $n$. Since $x \ge -1$ we have $1 + x \ge 0$, so multiplying both sides by this factor preserves the inequality.

$$(1+x)^{n+1} = (1+x)^{n}(1+x) \ge (1 + nx)(1+x) = 1 + (n+1)x + n x^{2} \ge 1 + (n+1)x.$$

For strictness, if $x \ne 0$ and $n \ge 2$, the step from the preceding exponent to the given one has remainder $(n-1)x^{2}>0$, making the last inequality strict. ∎

[Chinese original](./imp.bernoulli.md)
