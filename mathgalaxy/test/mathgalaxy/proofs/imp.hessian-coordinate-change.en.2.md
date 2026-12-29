# imp.hessian-coordinate-change · implication · draft translation

By the chain rule, $\partial_j(f\circ\psi)=\sum_i(\partial_i f\circ\psi)\partial_j\psi_i$. Differentiate in variable $k$; the product rule and chain rule give, at $b$,
$$\sum_{i,l}(\partial_l\partial_i f)(a)P_{lk}P_{ij}+\sum_i(\partial_i f)(a)\partial_k\partial_j\psi_i(b).$$
which is precisely the $(k,j)$ entry of the right-hand side. At a critical point the second term vanishes. Equality of mixed partial derivatives makes both Hessians symmetric, and differentiating $\psi^{-1}\circ\psi$ shows that $P$ is invertible. The conclusion follows by Sylvester's law of inertia.

[Chinese original](./imp.hessian-coordinate-change.md)
