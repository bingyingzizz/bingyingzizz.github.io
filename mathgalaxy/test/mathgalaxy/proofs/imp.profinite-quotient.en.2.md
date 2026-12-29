# imp.profinite-quotient · implication · draft translation

Write $G=\varprojlim C_i$. Apply `prop.profinite-closed-subgroup` to $G$ itself to replace $C_i$ by $p_i(G)$ without changing the limit, so we may assume $p_i$ is surjective. Set $K_i=p_i(K)$. Since $K$ is normal and $p_i$ surjective, each conjugation in $C_i$ lifts to $G$, so $K_i$ is normal. The transition map $f_{ij}$ sends $K_j$ into $K_i$ and induces a homomorphism of quotient groups. These homomorphisms satisfy compatibility, giving the profinite group $L=\varprojlim_i(C_i/K_i)$. Set $\theta(g)=(p_i(g)K_i)_i$. The coordinates are continuous homomorphisms forming a compatible family, so by the coordinate criterion for product topology $\theta:G\to L$ is a continuous homomorphism.

> continued in proofs/imp.profinite-quotient.en.3.md
