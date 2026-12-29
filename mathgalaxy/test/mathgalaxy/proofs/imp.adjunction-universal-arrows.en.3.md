# imp.adjunction-universal-arrows · implication · draft translation

Set $\Phi_{X,Y}(u)=G(u)\eta_X$. The universal property says this is a bijection from $\operatorname{Hom}_{\mathcal D}(F(X),Y)$ to $\operatorname{Hom}_{\mathcal C}(X,G(Y))$. For $a:X'\to X$ and $b:Y\to Y'$,
$$\Phi_{X',Y'}\bigl(b\,u\,F(a)\bigr)=G(b)G(u)G(F(a))\,\eta_{X'}=G(b)G(u)\,\eta_X\,a=G(b)\,\Phi_{X,Y}(u)\,a,$$
so the bijection is natural in both variables, $F\dashv G$. Moreover $\Phi(1_{F(X)})=\eta_X$, so the unit is $\eta$.

> continued in proofs/imp.adjunction-universal-arrows.en.4.md
