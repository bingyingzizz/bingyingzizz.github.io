# imp.smooth-map-local-composition · implication · reviewed translation

Suppose $F,G$ are smooth. At any point $p$, choose charts containing $p,F(p),G(F(p))$, with coordinate maps $\varphi,\psi,\theta$. By continuity, shrink the charts' domains until the image of $F$ lies in the domain of $\psi$ and the corresponding image of $G$ lies in the domain of $\theta$. Hence
$$\theta\circ G\circ F\circ\varphi^{-1}=(\theta\circ G\circ\psi^{-1})\circ(\psi\circ F\circ\varphi^{-1}).$$
The two factors are smooth. Applying `thm.chain-rule-multi` successively to each order of differentiation shows that compositions of smooth Euclidean maps are smooth; thus the first assertion can be used point by point. Continuity of the composite is given by 

> continued in proofs/imp.smooth-map-local-composition.en.4.md
