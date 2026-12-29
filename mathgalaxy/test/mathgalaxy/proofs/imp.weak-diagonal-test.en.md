# imp.weak-diagonal-test · implication · draft translation

prop.weak-hausdorff-basic + def.k-topology + prop.cg-equivalent-conditions + prop.coproduct-chaus + thm.tykhonov + prop.compact-hausdorff-closed-map ⇒ prop.weak-hausdorff-k-closed

Using Hausdorffness of images and closed projection of compact sets

If $X$ is weak Hausdorff, take a compact Hausdorff space $S$ and a continuous map $(a,b):S\to X\times X$. By `prop.coproduct-chaus`, $S\amalg S$ is compact Hausdorff, and its continuous image $K=a(S)\cup b(S)$ is by `prop.weak-hausdorff-basic` a compact Hausdorff subspace. The diagonal is closed in $K\times K$, so the coincidence set of $a,b$ is closed in $S$. By the definition of $k$-closedness, $\Delta_X$ is $k$-closed.

> continued in proofs/imp.weak-diagonal-test.en.2.md
