# imp.first-iso-vs · implication · draft translation

prop.kernel-image-vs + thm.quotient-universal-vs ⇒ thm.first-iso-vs

Restricting the codomain to the image and applying the universal property of the quotient space

By `prop.kernel-image-vs`, the kernel and image are both subspaces. Restrict the codomain of $T$ to its image and denote the resulting surjection by $T_0:V\to\operatorname{im}T$. Then $\ker T_0=\ker T$.

By `thm.quotient-universal-vs`, the map $T_0$ factors uniquely through the quotient projection, giving a well-defined linear map $\overline T$ that sends the coset $v+\ker T$ to $T(v)$.

> continued in proofs/imp.first-iso-vs.en.2.md
