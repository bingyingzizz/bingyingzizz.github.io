# imp.cgwh-fiber-product · implication · draft translation

Write the two maps as $f : S\to X$ and $g : S'\to X$. By `def.fibered-product`, express the pullback as the **inverse image of the diagonal**:
$$S \times_{X} S' = \{(s, s') : f(s) = g(s')\} = (f, g)^{-1}\bigl(\Delta_{X}\bigr), \qquad (f,g) : S\times S' \longrightarrow X\times X .$$
- By `thm.tykhonov`, $S\times S'$ is compact, and distinct points can be separated in some coordinate, so it is Hausdorff.
- By `prop.weak-hausdorff-k-closed`, $\Delta_{X}$ is $k$-closed.
- Pulling a $k$-closed set back along a continuous map **from a compact Hausdorff space** gives a closed set (see `def.k-topology`): $(f,g)^{-1}(\Delta_{X})$ is closed in $S\times S'$.

> continued in proofs/imp.cgwh-fiber-product.en.3.md
