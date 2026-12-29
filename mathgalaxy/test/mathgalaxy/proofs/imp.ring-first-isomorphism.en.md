# imp.ring-first-isomorphism · implication · draft translation

prop.ring-kernel-image + prop.quotient-ring-universal + def.ring-hom ⇒ thm.ring-first-isomorphism

Verify the induced map on the quotient

By `prop.ring-kernel-image`, $I=\ker f$ is a two-sided ideal and the image is a subring containing $1_S$. Since $f(1_R)=1_S\ne0$, the ideal $I$ is proper.

Restricting the codomain of $f$ to its image gives a unital ring homomorphism that vanishes on $I$. By `prop.quotient-ring-universal` there is a surjective ring homomorphism $R/I\to f(R)$ sending $r+I$ to $f(r)$. Moreover, $f(r)=f(s)$ if and only if $r-s\in I$, so this map is injective and hence a ring isomorphism.

> continued in proofs/imp.ring-first-isomorphism.en.2.md
