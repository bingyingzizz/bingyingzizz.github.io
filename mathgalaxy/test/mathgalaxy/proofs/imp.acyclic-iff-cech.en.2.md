# imp.acyclic-iff-cech · implication · draft translation

**$\implies$.** If $M$ is acyclic, the presheaf $H^{q}(M)$ vanishes for $q > 0$, leaving only the row $q = 0$. By `prop.spectral-degenerate-row`, $\check{H}^{n}(U, M) \cong H^{n}(U, M) = 0$ for $n > 0$.

**$\Longleftarrow$.** Induct on $n \ge 1$ simultaneously for all $U$ to show $H^{n}(U, M) = 0$. Suppose for all $0 < q < n$ and all $U$ we have $H^{q}(U, M) = 0$. Consider total-degree-$n$ terms $E^{p, n-p}_{2}$:
- $0 < n - p < n$: the presheaf $H^{n-p}(M)$ vanishes, so this term is zero;
- $p = 0$: $E^{0,n}_{2} = \check{H}^{0}(U, H^{n}(M)) = 0$ by `prop.cech-higher-cohomology-presheaf`;
- $p = n$: $E^{n,0}_{2} = \check{H}^{n}(U, M) = 0$ by hypothesis.

> continued in proofs/imp.acyclic-iff-cech.en.3.md
