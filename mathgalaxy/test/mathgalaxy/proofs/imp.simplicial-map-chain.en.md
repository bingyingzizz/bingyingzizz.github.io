# imp.simplicial-map-chain · implication · draft translation

def.simplicial-map + prop.product-continuity + def.simplicial-boundary + prop.simplicial-homology-classes ⇒ prop.simplicial-map-chain

Separate the cases of distinct image vertices, exactly one repeated pair, and greater degeneracy

**Continuity.** Fix a target vertex $w$ whose coordinate is $s_w=\sum_{f(v)=w}t_v$. Since the terms are nonnegative, $s_w>a$ holds exactly when some finite partial sum exceeds $a$, hence defines an open set. Also $1-s_w=\sum_{f(v)\ne w}t_v$, so similarly $s_w<a$ defines an open set. Thus every coordinate is continuous, and `prop.product-continuity` together with the subspace topology gives continuity of $|f|$. This argument also covers infinite vertex sets.

> continued in proofs/imp.simplicial-map-chain.en.2.md
