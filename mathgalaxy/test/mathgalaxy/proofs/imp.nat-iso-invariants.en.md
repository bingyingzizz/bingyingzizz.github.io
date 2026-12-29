# imp.nat-iso-invariants · implication · draft translation

def.natural-transformation + def.ff-faithful + def.essentially-surjective + def.cat-equivalence ⇒ prop.nat-iso-invariants

Conjugating the map on morphisms by a natural isomorphism

Let $\eta:F\to F'$ be a natural isomorphism. For $f:X\to Y$, naturality gives $F'(f)=\eta_YF(f)\eta_X^{-1}$. The map $h\mapsto\eta_Yh\eta_X^{-1}$ is a bijection from $\operatorname{Hom}(F(X),F(Y))$ to $\operatorname{Hom}(F'(X),F'(Y))$, so the two functors induce maps of morphism sets such that one is injective, surjective, or bijective if and only if the other has the corresponding property.

> continued in proofs/imp.nat-iso-invariants.en.2.md
