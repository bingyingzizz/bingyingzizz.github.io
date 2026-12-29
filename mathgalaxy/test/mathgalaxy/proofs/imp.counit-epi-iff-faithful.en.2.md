# imp.counit-epi-iff-faithful · implication · draft translation

Suppose $F:\mathcal C\to\mathcal D$ is left adjoint to $G$. In the notation of `def.adjoint`, write the adjunction isomorphism as
$$\Phi_{X,Z}:\operatorname{Hom}_{\mathcal D}(FX,Z)\xrightarrow{\sim}\operatorname{Hom}_{\mathcal C}(X,GZ).$$
For $Y,Z\in\mathcal D$ and $h:Y\to Z$, by naturality and `def.adjunction-unit`,
$$\Phi_{GY,Z}(h\circ\varepsilon_Y)=G(h)\circ\Phi_{GY,Y}(\varepsilon_Y)=G(h).$$
Thus the map obtained by precomposition with $\varepsilon_Y$ differs from $h\mapsto G(h)$ only by a bijection. By `def.mono`, with $Y$ fixed, $\varepsilon_Y$ is an epimorphism if and only if for each $Z$ the former map is injective. By `def.ff-faithful`, quantifying over all $Y$ shows that ev

> continued in proofs/imp.counit-epi-iff-faithful.en.3.md
