# 用有限层上的限制满射比较陪集数与扩张次数
`imp.galois-open-subgroup` · 推出 · strong 边 · 根 `../`

`lem.finite-galois-subextensions` Galois 扩张是有限 Galois 子扩张的有向并 + `prop.krull-neighborhoods` Krull 拓扑的邻域基 + `thm.infinite-galois-fixed-field` 任意 Galois 扩张的不动域 + `cor.infinite-galois-restriction` 限制同态的满性 + `thm.galois-correspondence` Galois 基本定理 + `def.subgroup-index` 子群指数 + `prop.infinite-galois-normal-intermediate` 正规中间域与正规子群 → `prop.galois-open-subgroup` Krull 拓扑下的开子群与有限中间域

在上述任一情形，取这样的 $K$。由限制同态定理，$r:G\to\operatorname{Gal}(K/F)$ 满射，且 $U$ 是 $V=\operatorname{Gal}(K/L)$ 的原像。两元素 $\sigma,\tau$ 属于同一左陪集当且仅当 $\tau^{-1}\sigma\in U$，即 $r(\tau)^{-1}r(\sigma)\in V$。故 $\sigma U\mapsto r(\sigma)V$ 良定义且单射，由 $r$ 满射知也是满射。按子群指数的定义及有限 Galois 对应，
$$[G:U]=[\operatorname{Gal}(K/F):V]=[L:F].$$
