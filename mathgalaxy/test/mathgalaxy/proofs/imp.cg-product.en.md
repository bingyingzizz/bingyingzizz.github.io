# imp.cg-product · implication · draft translation

prop.cg-equivalent-conditions + thm.quotient-product + def.locally-compact-space + thm.tykhonov ⇒ cor.cg-product

Using the locally compact quotient presentation and products of quotient maps

By `prop.cg-equivalent-conditions`, take the quotient map $q:L\to X$ from a locally compact Hausdorff space $L$ to $X$. $L\times Y$ is Hausdorff, and a product of two compact neighborhoods of a point is a compact neighborhood (by `thm.tykhonov`), so it is locally compact. By `thm.quotient-product`, $q\times\operatorname{id}_Y:L\times Y\to X\times Y$ is a quotient map. Apply the quotient characterization of compact generation again to obtain that $X\times Y$ is compactly generated.

[Chinese original](./imp.cg-product.md)
