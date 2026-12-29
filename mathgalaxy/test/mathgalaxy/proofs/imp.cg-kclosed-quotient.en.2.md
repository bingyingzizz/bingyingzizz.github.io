# imp.cg-kclosed-quotient · implication · draft translation

Write $Q=X/R$, and let $q:X\to Q$ be the quotient map. By `prop.cg-limits-colimits`, the ordinary quotient space is compactly generated. Write $A\boxtimes B=k(A\times B)$ for the categorical product. As sets,
$$R=(q\boxtimes q)^{-1}(\Delta_Q),\qquad q\boxtimes q:X\boxtimes X\to Q\boxtimes Q.$$
If $Q$ is weak Hausdorff, by `prop.weak-hausdorff-k-closed` the diagonal is closed in $Q\boxtimes Q$, hence its preimage $R$ is closed in $X\boxtimes X$.
Conversely, if $R$ is closed in $X\boxtimes X$, by `prop.cg-product-quotient`, both $q\boxtimes\operatorname{id}_X$ and $\operatorname{id}_Q\boxtimes q$ are quotient maps, so their composite $q\boxtimes q$ is also a quotient map. The preimage of the diagonal is 

> continued in proofs/imp.cg-kclosed-quotient.en.3.md
