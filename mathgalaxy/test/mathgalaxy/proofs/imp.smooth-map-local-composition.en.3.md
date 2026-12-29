# imp.smooth-map-local-composition · implication · draft translation

Suppose $F,G$ are smooth. For each point $p$, take charts at $p,F(p),G(F(p))$, denoted by $\varphi,\psi,\theta$. By continuity shrink the chart domains so that the image of $F$ lies in the domain of $\psi$ and the corresponding image of $G$ lies in the domain of $\theta$. Then
$$\theta\circ G\circ F\circ\varphi^{-1}=(\theta\circ G\circ\psi^{-1})\circ(\psi\circ F\circ\varphi^{-1}).$$
Both factors are smooth. Applying `thm.chain-rule-multi` at each order shows that the composition of smooth Euclidean maps is smooth, so the first assertion applies at each point. Continuity of the composition follows from `prop.continuous-composition`. The coordinate representation of the identity map in a si

> continued in proofs/imp.smooth-map-local-composition.en.4.md
