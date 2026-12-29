# imp.adjoint-criterion · implication · draft translation

lem.yoneda + ax.choice + def.adjoint + def.representable ⇒ thm.right-adjoint-criterion

Read off the action of the right adjoint on morphisms using the Yoneda lemma

**($\Longrightarrow$)** Suppose $F \dashv G$. Then for each $Y \in \mathcal{D}$,

$$\operatorname{Hom}_{\mathcal{D}}(F(-), Y) \;\cong\; \operatorname{Hom}_{\mathcal{C}}(-, G(Y))$$

The right-hand side is a representable functor, so the left-hand side is representable. ∎

**($\Longleftarrow$)** In a sufficiently large universe, use the axiom of choice to fix for each $Y$ a $G(Y) \in \mathcal{C}$ and a natural isomorphism

$$\alpha_{Y} : \operatorname{Hom}_{\mathcal{D}}(F(-), Y) \longrightarrow \operatorname{Hom}_{\mathcal{C}}(-, G(Y))$$

> continued in proofs/imp.adjoint-criterion.en.2.md
