# imp.tensor-representation-construction · implication · draft translation

Fix $g$. The map $(v,w)\mapsto\rho(g)v\otimes\sigma(g)w$ is linear in each variable; by the universal property of the tensor product, it extends uniquely to a linear map $\tau(g)$. On pure tensors we have $\tau(1)(v\otimes w)=v\otimes w$, and
$$\tau(g)\tau(h)(v\otimes w)=\rho(gh)v\otimes\sigma(gh)w=\tau(gh)(v\otimes w).$$
Pure tensors span the tensor product (one can also invoke uniqueness in the universal property directly), so $\tau(1)=\operatorname{id}$ and $\tau(g)\tau(h)=\tau(gh)$. In particular, $\tau(g^{-1})$ is a two-sided inverse of $\tau(g)$, yielding the structure of a left group module.

> continued in proofs/imp.tensor-representation-construction.en.3.md
