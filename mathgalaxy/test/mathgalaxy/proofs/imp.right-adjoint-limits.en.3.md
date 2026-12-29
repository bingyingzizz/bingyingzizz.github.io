# imp.right-adjoint-limits · implication · draft translation

$$\operatorname{Hom}_{\mathcal C}(X,G(L))\xrightarrow{\varphi^{-1}}\operatorname{Hom}_{\mathcal D}(F(X),L)\xrightarrow{(p_i\circ -)_i}\operatorname{Cone}(F(X),D)\xrightarrow{(\varphi)_i}\operatorname{Cone}(X,G\circ D)$$

The second is the universal property of $L$; the third applies the adjunction isomorphism for each $i$, namely $\operatorname{Hom}(F(X), D(i)) \cong \operatorname{Hom}(X, GD(i))$. This preserves compatibility of cones, since for a morphism of $D$, say $D(a) : D(i)\to D(j)$, we have $\varphi(D(a)\circ k)=G(D(a))\circ\varphi(k)$, where the variable denotes an arbitrary morphism from a value of the left adjoint to the source of that arrow, and the equality again follows from naturality.

> continued in proofs/imp.right-adjoint-limits.en.4.md
