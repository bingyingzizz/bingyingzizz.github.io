# imp.precanonical-preserves · implication · reviewed translation

By `prop.precanonical-subcanonical` representable presheaves are sheaves. By `prop.precanonical-sheaf`, every sheaf $F$ sends finite coproducts to products and quotients by internal equivalence relations to equalizers. Write $h_X=\operatorname{Hom}_{\mathcal C}(-,X)$. Applying `lem.yoneda` to the opposite category $\mathcal C^{\mathrm{op}}$ gives natural isomorphisms
$$\operatorname{Hom}(h_{\coprod_i X_i},F)\cong F(\coprod_i X_i)
\cong\prod_i F(X_i)\cong\prod_i\operatorname{Hom}(h_{X_i},F).$$
These maps are induced by the coproduct inclusions, establishing the coproduct universal property in sheaves. For the empty family this says that $F(0)$ is a singleton, so $h_0$ is initial.

> continued in proofs/imp.precanonical-preserves.en.3.md
