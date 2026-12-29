# imp.projective-coproduct · implication · draft translation

Suppose all $P_{i}$ ($i \in I$) are projective objects, and $Q := \coprod_{i} P_{i}$ has cocone maps $\iota_{i} : P_{i} \to Q$. Given any epimorphism $e : X \twoheadrightarrow Y$ and $f : Q \to Y$, construct $g$ with $e g = f$.
- Restrict to each component to get $f \iota_{i} : P_{i} \to Y$. Since $P_{i}$ is projective, use `ax.choice` to simultaneously choose $g_{i} : P_{i} \to X$ satisfying $e g_{i} = f \iota_{i}$.
- The coproduct **universal property** gives a unique $g : Q \to X$ satisfying $g \iota_{i} = g_{i}$ (for all $i$).
- Then $e g \iota_{i} = e g_{i} = f \iota_{i}$ holds for every $i$, so by **uniqueness** in the coproduct universal property, $e g = f$.

> continued in proofs/imp.projective-coproduct.en.3.md
