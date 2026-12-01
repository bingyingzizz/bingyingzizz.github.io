# 有限域扩张的 Galois 群
`imp.mg4h1-finite-field-galois` · 推出 · strong 边 · 根 `../`

`thm.finite-field-subfield` 有限域的子域判据 + `thm.finite-field-cardinality` 有限域的元素个数 + `cor.finite-field-separable` 有限域扩张可分 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `thm.galois-correspondence` 伽罗瓦基本定理 → `thm.finite-field-galois` 有限域扩张的 Galois 群

写 $q=p^r$。由有限域子域判据，$F=\mathbb F_q\subseteq E=\mathbb F_{q^n}$，基计数得 $[E:F]=n$。$E$ 是 $X^{q^n}-X$ 在 $F$ 上的分裂域，导数为 $-1$，故有限 Galois。$\sigma(x)=x^q$ 是固定 $F$ 的域自同构，且 $\sigma^n=1$。若 $1\le d<n$ 且 $\sigma^d=1$，则 $q^n$ 个元素均为次数 $q^d$ 的非零多项式 $X^{q^d}-X$ 的根，矛盾。因此 $\sigma$ 阶为 $n$；由有限 Galois 群阶等于扩张次数，$\langle\sigma\rangle=\operatorname{Gal}(E/F)$。
