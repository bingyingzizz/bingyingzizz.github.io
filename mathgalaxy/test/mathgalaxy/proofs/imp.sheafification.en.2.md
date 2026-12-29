# imp.sheafification · implication · draft translation

**The result is a sheaf.** The presheaf $\widehat{H}T$ is separated, and applying the construction once more to a separated presheaf gives a sheaf (part 2 of `prop.cech-properties`), so $T^{\sharp}$ is a sheaf.
**Identity on sheaves.** When $F$ is a sheaf, $\eta_F$ is an isomorphism (part 3), so $F^{\sharp}\cong F$; in particular $\sharp$ is idempotent.
**Universal property.** Let $F$ be a sheaf. First show that $\eta_T$ induces $\operatorname{Hom}(\widehat{H}T,F)\cong\operatorname{Hom}(T,F)$.
- Existence: given $\alpha:T\to F$, define $\beta=\eta_F^{-1}\circ\widehat{H}\alpha$. By naturality of $\eta$, $\beta\circ\eta_T=\alpha$.
- Uniqueness: an element of $\widehat{H}T(X)$ is represented by a cla

> continued in proofs/imp.sheafification.en.3.md
