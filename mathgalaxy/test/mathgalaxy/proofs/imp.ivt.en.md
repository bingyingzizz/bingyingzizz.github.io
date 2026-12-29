# imp.ivt · implication · reviewed translation

thm.real-ordered-field + def.metric-continuity ⇒ thm.ivt

Ruling out both strict inequalities by continuity at the supremum

If $c=f(a)$ or $c=f(b)$, take the corresponding endpoint. In the remaining cases, if $f(a)>c>f(b)$ replace $f,c$ by $-f,-c$ respectively. Negation preserves continuity because absolute increments are unchanged. It therefore suffices to treat $f(a)<c<f(b)$.

Set $S=\{x\in[a,b]:f(x)\le c\}$. It contains $a$ and is bounded above by $b$, so the least upper bound property of the reals gives $\xi=\sup S\in[a,b]$.

> continued in proofs/imp.ivt.en.2.md
