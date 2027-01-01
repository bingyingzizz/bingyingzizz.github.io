# imp.cofinal-colimit · implication · reviewed translation

Given $h:i\to i'$, choose $f':i'\to Fj'$. Computing $p_i$ with $(j',f'h)$ gives $p_{i'}D(h)=p_i$. Hence $(p_i)$ is a cocone over $D$. Computing with the identity arrow $1_{Fj}$ shows $p_{Fj}=g_j$, so this cocone restricts along $F$ to exactly the original cocone.

**Restriction is a bijection.** If a cocone over $D$, say $(q_i)$, also restricts along $F$ to $(g_j)$, then for the $(j,f)$ above, $q_i=q_{Fj}D(f)=g_jD(f)=p_i$. So the extension is unique, and restriction gives a vertex-preserving bijection. For $v:N\to N'$, restricting and then composing with $v$ gives the same result as composing with $v$ and then restricting; this is naturality in the vertex.

> continued in proofs/imp.cofinal-colimit.en.3.md
