# imp.lagrange · implication · draft translation

def.subgroup + prop.quotient-partition + prop.group-basic ⇒ thm.lagrange

Partitioning a finite group into equally sized left cosets

**Step 1: Left cosets are equivalence classes.** Take a subgroup $H$ and define a relation on $G$ by $g_1 \sim g_2 :\iff g_1^{-1} g_2 \in H$.

It is reflexive ($g^{-1}g = e \in H$), symmetric ($g_1^{-1}g_2 \in H \implies (g_1^{-1}g_2)^{-1} = g_2^{-1}g_1 \in H$), and transitive (the product remains in $H$), so it is an equivalence relation. Moreover,

$$g_1 \sim g_2 \iff g_1^{-1} g_2 \in H \iff g_2 \in g_1 H,$$

Thus the equivalence classes are exactly the left cosets. By `prop.quotient-partition`, distinct left cosets are pairwise disjoint and cover $G$.

> continued in proofs/imp.lagrange.en.2.md
