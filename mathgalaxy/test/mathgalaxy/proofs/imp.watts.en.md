# imp.watts · implication · draft translation

thm.hom-tensor-adjunction-mod + prop.tensor-right-exact + def.exact-functor + thm.right-adjoint-preserves-limits ⇒ thm.watts

The comparison map for a free module of rank one induces an isomorphism on cokernels

Set $P=F(R)$. The map $M\to\operatorname{Hom}_R(P,F(M))$ sends $m$ to $F(\rho_m)$. As $\rho_{am+bm'}=a\rho_m+b\rho_{m'}$ and $F$ is $R$-linear, this is linear. By the adjunction of `thm.hom-tensor-adjunction-mod` it corresponds to $\tau_M:M\otimes_R P\to F(M)$ in the statement. Every $h:M\to N$ satisfies $h\rho_m=\rho_{h(m)}$, so $\tau$ is natural.

> continued in proofs/imp.watts.en.2.md
