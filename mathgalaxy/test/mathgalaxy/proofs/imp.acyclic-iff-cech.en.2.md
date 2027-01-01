# imp.acyclic-iff-cech · implication · reviewed translation

**$\implies$.** If $M$ is acyclic, the presheaves $H^{q}(M)$ ($q > 0$) vanish, leaving only the row $q = 0$, and `prop.spectral-degenerate-row` gives $\check{H}^{n}(U, M) \cong H^{n}(U, M) = 0$ ($n > 0$).

**$\Longleftarrow$.** Induct on $n \ge 1$, proving $H^{n}(U, M) = 0$ for all $U$ simultaneously. Assume $H^{q}(U, M) = 0$ already for all $0 < q < n$ and all $U$. Consider the terms $E^{p, n-p}_{2}$ of total degree $n$:
- $0 < n - p < n$: the presheaf $H^{n-p}(M)$ is zero, so the term is zero;
- $p = 0$: $E^{0,n}_{2} = \check{H}^{0}(U, H^{n}(M)) = 0$ (`prop.cech-higher-cohomology-presheaf`);
- $p = n$: $E^{n,0}_{2} = \check{H}^{n}(U, M) = 0$ (hypothesis).

> continued in proofs/imp.acyclic-iff-cech.en.3.md
