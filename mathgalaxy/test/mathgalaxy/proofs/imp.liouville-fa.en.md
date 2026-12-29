# imp.liouville-fa · implication (derived) · reviewed translation

prop.complex-differentiable-continuous + thm.liouville + cor.heine-borel + prop.continuous-bounded-on-compact + prop.algebraically-closed-criteria + prop.complex-triangle + prop.complex-field ⇒ thm.fundamental-algebra

Liouville’s theorem $\implies$ fundamental theorem of algebra via complex analysis

Let $p(z) = a_n z^n + \cdots + a_1 z + a_0$ with $n \ge 1$ and $a_n \ne 0$. Suppose for a contradiction that $p$ has no zeros in $\mathbb{C}$.

**The function $1/p$ is entire.** Since $p$ is nowhere zero, $g := 1/p$ is holomorphic on $\mathbb{C}$. Indeed, polynomials are differentiable term by term, and the difference quotient of the reciprocal is $-\frac{p(z+h)-p(z)}{h\,p(z+h)p(z)}$, which converges as $h\to0$.

> continued in proofs/imp.liouville-fa.en.2.md
