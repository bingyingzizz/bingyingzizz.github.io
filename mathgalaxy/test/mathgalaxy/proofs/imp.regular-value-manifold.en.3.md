# imp.regular-value-manifold · implication · draft translation

**Closedness.** The space $M$ is Hausdorff, so the singleton $\{c\}$ is closed. Since $F$ is continuous, $S=F^{-1}(c)$ is closed.

**Tangent spaces.** Denote inclusion by $i:S\hookrightarrow N$. By `prop.embedded-submanifold-structure`, $i$ is an immersion, hence $\mathrm di_p$ is injective with image dimension $n-m$. The composition $F\circ i$ is constant, so `prop.differential-chain-rule` gives $\mathrm dF_p\circ\mathrm di_p=0$. Hence $\mathrm di_p(T_pS)\subseteq\ker\mathrm dF_p$. By `thm.rank-nullity`, $\dim\ker\mathrm dF_p=n-m$; the dimensions agree, proving equality.

If $F$ is a submersion, every point of $M$ is a regular value, so every nonempty fiber satisfies the conclusion. ∎

[Chinese original](./imp.regular-value-manifold.md)
