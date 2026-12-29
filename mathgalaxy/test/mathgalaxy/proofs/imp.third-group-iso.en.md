# imp.third-group-iso · implication · draft translation

thm.first-iso + prop.quotient-group-construction + def.normal-subgroup + lem.group-hom-kernel-normal ⇒ thm.third-group-iso

Apply the first isomorphism theorem to the natural map

Since $H$ is normal in $G$, restricting the conjugating elements to $K$ shows that $H$ is also normal in $K$. Define $\theta:G/H\to G/K$ by $\theta(gH)=gK$. If $gH=g'H$, then $g^{-1}g'\in H\le K$, so $gK=g'K$. Thus $\theta$ is well defined. By coset multiplication we have $\theta((gH)(hH))=ghK=(gK)(hK)$, and every $gK$ is the image of $gH$, so it is a surjective homomorphism.

> continued in proofs/imp.third-group-iso.en.2.md
