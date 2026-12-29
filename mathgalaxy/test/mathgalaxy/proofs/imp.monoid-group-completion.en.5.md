# imp.monoid-group-completion · implication · draft translation

**Existence of factorization.** Given a group $H$ and monoid homomorphism $f:M\to U(H)$, by `def.free-group-universal` there exists a unique group homomorphism $\tilde f:F\to H$ with $\tilde f\circ\iota=f$ as maps. Since $f$ preserves multiplication,
$$\tilde f(r_{a,b})=f(a)f(b)f(ab)^{-1}=e.$$
By `lem.group-hom-kernel-normal`, $\ker\tilde f$ is a normal subgroup containing all $r_{a,b}$, so $N\subseteq\ker\tilde f$. By `prop.quotient-group-universal` there exists a group homomorphism $\bar f:G(M)\to H$ such that $\bar f\circ\pi=\tilde f$, hence $\bar f\circ\eta_M=f$.

> continued in proofs/imp.monoid-group-completion.en.6.md
