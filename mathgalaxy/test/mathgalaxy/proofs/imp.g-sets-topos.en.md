# imp.g-sets-topos · implication · draft translation

def.presheaf-cat + prop.lex-reflection-topos ⇒ prop.g-sets-topos

Write actions as presheaves on a one-object category

Take a small category $BG$ with one object $*$ and set $\operatorname{End}(*)=G$ with composition $g\circ h=gh$. A presheaf $P$ gives a set $X=P(*)$ and maps $P(g):X\to X$ satisfying $P(gh)=P(h)\circ P(g)$ and $P(1)=\mathrm{id}_X$. Thus $g\cdot x=P(g^{-1})(x)$ defines a left action. Conversely set $P(g)(x)=g^{-1}\cdot x$ to recover the presheaf from the left action. The unique component of a natural transformation intertwines the source and target maps $P(g)$, precisely the equivariance condition. The two constructions are inverse on objects and morphisms.

> continued in proofs/imp.g-sets-topos.en.2.md
