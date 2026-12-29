# imp.td-reflective · implication · draft translation

prop.connected-image-closure + prop.connected-components + prop.quotient-continuity + def.totally-disconnected + def.reflective-subcategory + def.connected ⇒ prop.td-reflective

Universal property of the quotient by connected components

Let $q:X\to Q$ be the component quotient, with $Q$ endowed with the quotient topology. The fibers of $q$ are precisely the connected components of $X$.

**$Q$ is totally disconnected.** Let $B$ be a connected component of $Q$. By `prop.connected-image-closure`, $\overline B$ is connected, and by maximality $B$ is closed, so $q^{-1}(B)$ is closed in $X$.

> continued in proofs/imp.td-reflective.en.2.md
