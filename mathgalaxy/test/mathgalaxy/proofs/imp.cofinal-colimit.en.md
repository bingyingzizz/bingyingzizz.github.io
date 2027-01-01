# imp.cofinal-colimit · implication · reviewed translation

def.limit + def.cone + def.cofinal-functor + prop.limit-cone-unique ⇒ thm.cofinal-colimit

Extending a cocone along arrows in the comma category

**Extending cocones.** Let $g_j:D(Fj)\to N$ be a cocone over $D\circ F$. For each $i\in I$, by `def.cofinal-functor`, in the nonempty category $i\downarrow F$ choose an object $(j,f:i\to Fj)$ and put
$$p_i=g_j\circ D(f):D(i)\to N.$$
If $u:(j,f)\to(j',f')$ is an arrow of the comma category, then $F(u)f=f'$, so
$$g_{j'}D(f')=g_{j'}D(Fu)D(f)=g_jD(f).$$
Repeating this equality along any finite zigzag of arrows provided by connectedness shows that $p_i$ does not depend on the choice.

> continued in proofs/imp.cofinal-colimit.en.2.md
