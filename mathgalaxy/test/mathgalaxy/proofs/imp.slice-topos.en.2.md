# imp.slice-topos · implication · draft translation

Write sheafification as $a$ and its unit as $\eta$. For $(U,s)$, each arrow in a base sieve $u:V\to U$ lifts uniquely to $(V,s|_V)\to(U,s)$. By `prop.slice-covering-sieve`, the lifts of all arrows of a covering sieve on $U$ cover $(U,s)$. Thus by `prop.cocontinuous-covering-lifting`, $j_T$ is cocontinuous and induces a geometric morphism whose inverse image is precomposition followed by sheafification. By `def.induced-topology`, $j_T$ is also continuous, so the precomposition of a base sheaf $A$, namely $(U,s)\mapsto A(U)$, is already a sheaf; inverse image is just precomposition.

> continued in proofs/imp.slice-topos.en.3.md
