# imp.kan-unifies · implication · reviewed translation

**(2) Necessity.** Suppose $F\dashv G$ with unit $\eta$ and counit $\varepsilon$. For any functor $K:\mathcal{C}\to\mathcal{E}$, the pair $(KG,K\eta)$ is a left Kan extension of $K$ along $F$. Indeed, the map
$$\operatorname{Nat}(KG,H)\to\operatorname{Nat}(K,HF),\qquad\beta\mapsto(\beta F)\circ(K\eta)$$
has inverse $\gamma\mapsto(H\varepsilon)\circ(\gamma G)$. Starting with $\gamma$, naturality of $\gamma$ with respect to $\eta$ writes the composite as $(H\varepsilon F)\circ(HF\eta)\circ\gamma$. Starting with $\beta$, naturality of $\beta$ with respect to $\varepsilon$ gives $\beta\circ(KG\varepsilon)\circ(K\eta G)$. These reduce to the original transformations by the triangle identities 

> continued in proofs/imp.kan-unifies.en.3.md
