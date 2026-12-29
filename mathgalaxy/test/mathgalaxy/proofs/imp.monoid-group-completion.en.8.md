# imp.monoid-group-completion · implication · draft translation

**Adjunction.** Existence and uniqueness of factorization show that
$$\Phi_{M,H}:\operatorname{Hom}_{\mathbf{Grp}}(G(M),H)\to\operatorname{Hom}_{\mathbf{Mon}}(M,U(H)),\qquad h\mapsto U(h)\circ\eta_M$$
is bijective. For monoid homomorphism $u:M'\to M$ and group homomorphism $k:H\to H'$,
$$\Phi_{M',H'}(k\,h\,G(u))=k\,h\,G(u)\,\eta_{M'}=k\,h\,\eta_M\,u=U(k)\circ\Phi_{M,H}(h)\circ u.$$
so the bijection is natural in both variables. By `def.adjoint`, $G$ is left adjoint to $U$. $U$ is inclusion of a full subcategory, so $\mathbf{Grp}$ is reflective.

[Chinese original](./imp.monoid-group-completion.md)
