# imp.group-order-prime-square-abelian · implication · draft translation

By `def.p-group`, an order of $p^2$ does indeed give a $p$-group. Write the center of the group as $Z=C_G(G)$. By the subgroup property of centralizers, $Z$ is a subgroup of $G$. By the nontrivial-center theorem for finite $p$-groups, $Z$ is nontrivial. Lagrange's theorem then gives $|Z|\in\{p,p^2\}$. If $|Z|=p^2$, the claim follows. If $|Z|=p$, then $Z$ is normal because it is fixed pointwise under conjugation. By the construction of quotient groups and Lagrange's theorem, $|G/Z|=[G:Z]=p$, so the prime-order group criterion makes the quotient cyclic. By the central quotient lemma, $G$ is abelian, contradicting $Z\ne G$. Thus necessarily $Z=G$. ∎

> continued in proofs/imp.group-order-prime-square-abelian.en.3.md
