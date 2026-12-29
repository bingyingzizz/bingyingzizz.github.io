# imp.right-adjoint-limits · implication · draft translation

First, $G(p_{i}) : G(L) \to G(D(i))$ form a cone over $G\circ D$, since $G$ is a functor and the maps $p_{i}$ are compatible. Write $\operatorname{Cone}(T,H)$ for the set of cones with vertex $T$ over the diagram $H$. For any $X\in\mathcal C$, consider the map sending $h:X\to G(L)$ to the cone $(G(p_i)\circ h)_i$:

$$\operatorname{Hom}_{\mathcal C}(X,G(L))\longrightarrow\operatorname{Cone}(X,G\circ D).$$

It is a bijection. By naturality of the adjunction, for $k : F(X) \to L$ we have $\varphi(p_{i}\circ k) = G(p_{i})\circ\varphi(k)$. Thus this map agrees with the composite of the following three bijections:

> continued in proofs/imp.right-adjoint-limits.en.3.md
