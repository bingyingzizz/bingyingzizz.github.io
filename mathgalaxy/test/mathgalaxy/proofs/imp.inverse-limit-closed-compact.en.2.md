# imp.inverse-limit-closed-compact · implication · draft translation

For each pair $i\le j$ set $E_{ij}=\{x:f_{ij}(x_j)=x_i\}$. If $x\notin E_{ij}$, then $f_{ij}(x_j)\ne x_i$. Choose disjoint open neighborhoods $U,V$ of the two points in the Hausdorff space $G_i$. The maps $x\mapsto f_{ij}(x_j)$ and $x\mapsto x_i$ are continuous, so the intersection of the preimages of $U,V$ is an open neighborhood of $x$ disjoint from $E_{ij}$. Thus $E_{ij}$ is closed. The inverse limit is the intersection of all $E_{ij}$, hence closed by `prop.closed-closure-laws`.

If each $G_i$ is compact, the product is compact by Tychonoff's theorem; by `prop.compact-basic-operations` its closed subspace $\varprojlim G_i$ is also compact. ∎

[Chinese original](./imp.inverse-limit-closed-compact.md)
