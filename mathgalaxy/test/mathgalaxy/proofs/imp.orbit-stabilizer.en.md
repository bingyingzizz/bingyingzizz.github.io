# imp.orbit-stabilizer · implication · reviewed translation

prop.stabilizer-subgroup + prop.orbit-coset-bijection + thm.lagrange ⇒ thm.orbit-stabilizer

Count using the bijection between orbit points and cosets

By `prop.stabilizer-subgroup`, the stabilizer $G_x$ is a subgroup, so we can form its left cosets. By `prop.orbit-coset-bijection`, each point of the orbit corresponds to a unique left coset. Thus $|Gx|=[G:G_x]$. Applying `thm.lagrange` to the stabilizer gives $|G|=[G:G_x]|G_x|$. Substitution into the first equality yields the product formula and the divisibility assertion.

Let a finite group $G$ act on a set $X$, and let $x \in X$. Then $\operatorname{Stab}(x) \le G$ and

> continued in proofs/imp.orbit-stabilizer.en.2.md
