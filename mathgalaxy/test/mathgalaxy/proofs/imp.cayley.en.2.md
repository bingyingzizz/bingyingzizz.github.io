# imp.cayley · implication · draft translation

**Step 3: The action is free, so the homomorphism is injective.** If $gh=h$, multiplying both sides on the right by $h^{-1}$ immediately gives $g=e$, so left multiplication acts freely. If $\rho(g)=\rho(k)$, evaluation at the identity gives $g=ge=ke=k$, so $\rho$ is injective.

**Step 4: When $|G| = n$, identify the target with $S_n$.** We have $\operatorname{Sym}(G) \cong S_n$ by arbitrarily numbering the elements of $G$. Specifically, given a numbering bijection $b:G\to\{1,\ldots,n\}$, the map $g\mapsto b\circ\rho(g)\circ b^{-1}$ preserves composition and is still injective. Since the image of a group homomorphism is a subgroup, its image is the desired subgroup. ∎

> continued in proofs/imp.cayley.en.3.md
