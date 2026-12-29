# imp.smooth-autonomous-ode · implication · draft translation

nversion is smooth, write $B(T)=(I-T)^{-1}$. When $\|T\|<1$ and $H$ is sufficiently small,
$$B(T+H)-B(T)=B(T+H)H B(T).$$
The norm of the inverse is locally bounded, so the right-hand side is $O(\|H\|)$. Substituting once more yields the derivative $DB(T)[H]=B(T)H B(T)$ and remainder $O(\|H\|^2)$. This first gives continuous differentiability, and repeated differentiation gives smoothness. Thus $a\mapsto z_a$ is continuous, and its derivative is composed of smooth operations and $z_a$. Induction proves smoothness. Curves depending continuously on $a$ in the uniform norm are jointly continuous on $(t,a)$, by the triangle inequality and continuity of each fixed curve. The same holds for all initial-value derivatives

> continued in proofs/imp.smooth-autonomous-ode.en.6.md
