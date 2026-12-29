# imp.planar-divergence-c1 · implication · draft translation

Suppose a term is supported in a boundary rectangle and the region lies below the graph $y=g(x)$. Interchanging the axes together with the two field components preserves divergence and outward flux; Fubini interchanges the area integration order. Denote the height of the rectangle's lower edge by $c$. Set $J(x)=\int_c^{g(x)}P(x,y)\,dy$. First fix the upper limit $g(x)$. By `thm.differentiate-under-integral` the difference quotient of this part tends to $\int_c^{g(x)}\partial_xP(x,y)\,dy$, since the continuous partial derivative is bounded on the closed rectangle. Next compute the contribution from the changing upper limit. By continuity, $\int_{g(x)}^{g(x+h)} P(x+h,y)\,dy$ equals $P(x,g(x))(g(x+h)-g(x))+o(|h|)$, w

> continued in proofs/imp.planar-divergence-c1.en.7.md
