# imp.chaus-limits · implication · draft translation

def.chaus + prop.limit-construction + prop.product-continuity + prop.subspace-continuity + prop.compact-basic-operations + thm.tykhonov ⇒ prop.chaus-limits

Impose closed conditions in the product for each arrow

Let $D$ be a small diagram. By `prop.limit-construction`, its limit in $\mathbf{Top}$ is the product $P=\prod_i D(i)$ restricted to its subspace $L$ determined, for each arrow $a:i\to j$, by the condition $D(a)(x_i)=x_j$. More explicitly, by `prop.product-continuity` the maps of a compatible cone uniquely give a continuous map to $P$ as its coordinates. Compatibility puts its image in $L$, and by `prop.subspace-continuity` it remains continuous after restricting its codomain.

> continued in proofs/imp.chaus-limits.en.2.md
