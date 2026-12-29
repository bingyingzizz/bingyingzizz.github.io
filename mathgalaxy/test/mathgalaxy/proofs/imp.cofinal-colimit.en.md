# imp.cofinal-colimit · implication · draft translation

def.limit + def.cone + def.cofinal-functor + prop.limit-cone-unique ⇒ thm.cofinal-colimit

Extending a cocone along arrows in the comma category

**Extend a cocone.** Let $g_j:D(Fj)\to N$ be a cocone over $D\circ F$. For each $i\in I$, by `def.cofinal-functor` choose an object $(j,f:i\to Fj)$ of the nonempty category $i\downarrow F$ and set
$$p_i=g_j\circ D(f):D(i)\to N.$$
If $u:(j,f)\to(j',f')$ is a morphism of the comma category, then $F(u)f=f'$, so
$$g_{j'}D(f')=g_{j'}D(Fu)D(f)=g_jD(f).$$
Repeating the equality along any finite zigzag of arrows given by connectedness shows that $p_i$ does not depend on the choice.

> continued in proofs/imp.cofinal-colimit.en.2.md
