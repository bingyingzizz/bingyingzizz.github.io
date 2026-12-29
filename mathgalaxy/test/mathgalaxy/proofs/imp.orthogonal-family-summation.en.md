# imp.orthogonal-family-summation · implication · draft translation

prop.inner-pythagoras + def.complete + def.net + def.bound + prop.countable-union + def.countable-choice + lem.archimedean + def.topological-convergence ⇒ prop.orthogonal-family-summation

The square-norm identity for finite orthogonal sums and completeness

For each finite set $J$, induction using `prop.inner-pythagoras` gives $\|s_J\|^2=\sum_{i\in J}\|v_i\|^2$. If $S<\infty$, use countable choice to select finite sets $F_n$ such that $\sum_{i\in F_n}\|v_i\|^2>S-2^{-n}$, and replace $F_n$ by the finite union of all sets up to that point, making the sequence increasing. For $m\ge n$,

$$\|s_{F_m}-s_{F_n}\|^2=\sum_{i\in F_m\setminus F_n}\|v_i\|^2<2^{-n}.$$

> continued in proofs/imp.orthogonal-family-summation.en.2.md
