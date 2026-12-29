# imp.taylor-multi · implication · draft translation

thm.taylor + thm.chain-rule-multi + thm.mixed-partials + cor.heine-borel + prop.continuous-bounded-on-compact + thm.continuous-partials-differentiable ⇒ thm.taylor-multi

Taylor's formula along a line segment and symmetry of mixed partial derivatives

**Step one: reduce to one variable along the segment.** Set $\gamma(t) := a + th$ and $\varphi(t) := f(\gamma(t))$, with $t \in [0,1]$. Applying `thm.continuous-partials-differentiable` successively to the partial derivatives shows that they have total differentials whenever their next-order partial derivatives are continuous. Differentiating along the segment once is equivalent to applying the operator $\sum_i h_i\partial_i$. Repeated application of the chain rule gives

> continued in proofs/imp.taylor-multi.en.2.md
