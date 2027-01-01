# imp.choice-implies-dc · implication · reviewed translation

ax.choice + ax.repl + thm.induction ⇒ prop.choice-implies-dc

Choose a successor for each point, then apply recursion on the natural numbers

Take $A,R,x_0$ as in `def.dependent-choice`. For every $x\in A$, the successor set $S_x=\{y\in A:xRy\}$ is nonempty. Replacement `ax.repl` collects these sets into the family $\{S_x:x\in A\}$. By `ax.choice` obtain a choice function $c$ on that family. Define $F(x)=c(S_x)$, yielding $xRF(x)$. If distinct points have identical successor sets, their shared chosen successor is valid for both.

> continued in proofs/imp.choice-implies-dc.en.2.md
