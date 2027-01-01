# imp.mobius-biholomorphic · implication · draft translation

prop.mobius-group + prop.conformal-iff ⇒ prop.mobius-biholomorphic

Calculate derivatives in the two types of coordinates

Let $T(z)=(az+b)/(cz+d)$, with $\Delta=ad-bc\ne0$. When either the source or image point is infinity, use coordinate $1/z$ accordingly.

**Finite non-pole.** Here $cz+d\ne0$, and $T$ is holomorphic with $T'(z)=\Delta/(cz+d)^2\ne0$.

**Finite pole.** In this case $c\ne0$, the pole is $p=-d/c$, and the image is infinity. The coordinate expression is $1/T(z)=(cz+d)/(az+b)$. Since $ap+b=-\Delta/c\ne0$, it is holomorphic near $p$ and its derivative at $p$ is $-\Delta/(ap+b)^2\ne0$.

> continued in proofs/imp.mobius-biholomorphic.en.2.md
