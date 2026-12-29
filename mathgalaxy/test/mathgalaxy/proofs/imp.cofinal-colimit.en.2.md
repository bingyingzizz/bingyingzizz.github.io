# imp.cofinal-colimit · implication · draft translation

Given $h:i\to i'$, choose $f':i'\to Fj'$. Computing $p_i$ using $(j',f'h)$ gives $p_{i'}D(h)=p_i$. Hence $(p_i)$ is a cocone over $D$. Computing with the identity arrow $1_{Fj}$ gives $p_{Fj}=g_j$, so its restriction along $F$ is the original cocone.

**Restriction is a bijection.** If the restriction of a cocone $(q_i)$ over $D$ along $F$ is also $(g_j)$, then for the above $(j,f)$ we have $q_i=q_{Fj}D(f)=g_jD(f)=p_i$. Thus extension is unique and restriction gives a vertex-preserving bijection. For $v:N\to N'$, first restricting and then composing with $v$ equals first composing with $v$ and then restricting. This is naturality in the vertex.

> continued in proofs/imp.cofinal-colimit.en.3.md
