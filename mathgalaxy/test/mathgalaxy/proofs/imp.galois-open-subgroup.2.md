# 用有限层上的限制满射比较陪集数与扩张次数
`imp.galois-open-subgroup` · 推出 · strong 边 · 根 `../`

`lem.finite-galois-subextensions` Galois 扩张是有限 Galois 子扩张的有向并 + `prop.krull-neighborhoods` Krull 拓扑的邻域基 + `thm.infinite-galois-fixed-field` 任意 Galois 扩张的不动域 + `cor.infinite-galois-restriction` 限制同态的满性 + `thm.galois-correspondence` Galois 基本定理 + `def.subgroup-index` 子群指数 + `prop.infinite-galois-normal-intermediate` 正规中间域与正规子群 → `prop.galois-open-subgroup` Krull 拓扑下的开子群与有限中间域

反过来，若 $U$ 开，取单位元的基本邻域 $\operatorname{Gal}(E/K)\subseteq U$，其中 $K/F$ 为有限 Galois 扩张。由 `prop.infinite-galois-normal-intermediate`，$E/K$ 为 Galois 扩张。由 Galois 扩张的不动域定理，$\operatorname{Gal}(E/K)$ 的不动域为 $K$。该群的每个元素都固定 $L$，故 $L\subseteq K$。于是 $L$ 作为有限维 $F$-向量空间 $K$ 的子空间，维数有限。

> 续见 proofs/imp.galois-open-subgroup.3.md
