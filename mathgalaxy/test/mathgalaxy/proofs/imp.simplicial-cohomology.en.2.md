# imp.simplicial-cohomology · implication · draft translation

For the second equality, first remove the free abelian sheaf construction by `prop.free-abelian-sheaf-adjunction`, then use the coproduct universal property to obtain a product, and finally apply the sheafification adjunction in `thm.sheafification` and `lem.yoneda` on each factor.

**Fix $q$.** The complex $\mathbb{Z}\cdot K_{\bullet} \to \mathbb{Z}\cdot h_{X}^{\sharp}$ is exact and $I^{q}$ injective, so $\operatorname{Hom}(-, I^{q})$ gives an exact sequence; cohomology in the $p$ direction at $p = 0$ is $\operatorname{Hom}(\mathbb{Z}\cdot h_{X}^{\sharp}, I^{q}) = I^{q}(X)$ and zero elsewhere.

> continued in proofs/imp.simplicial-cohomology.en.3.md
