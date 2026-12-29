# imp.csz-free · implication · draft translation

- $\lambda = 0$: $S$ is the empty set or a singleton, immediate.
- **Limit ordinal.** Compactness gives $C(S, \mathbb{Z}) = \bigcup_{\mu<\lambda} C(S_{\mu}, \mathbb{Z})$, with injective transition maps. A monomial whose indices are all less than $\mu$ has only smaller monomials whose indices are also less than $\mu$, so it belongs to $E(S)$ exactly when it belongs to $E(S_{\mu})$. Thus $E(S) = \bigcup E(S_{\mu})$ is linearly independent.
- **Successor $\lambda = \mu + 1$.** Set $S^{\varepsilon} = \{x \in S_{\mu} : (x, \varepsilon) \in S\}$ ($\varepsilon = 0,1$) and $S' = S^{0} \cap S^{1}$. Define $\delta f(x) = f(x,1) - f(x,0)$ ($x \in S'$). The map $S \to S_{\mu}$ is a quotient map, hence 

> continued in proofs/imp.csz-free.en.5.md
