# 从有限正规闭包组成的有向族拼接自同构
`imp.galois-group-inverse-limit` · 推出 · strong 边 · 根 `../`

`lem.finite-galois-subextensions` Galois 扩张是有限 Galois 子扩张的有向并 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `cor.infinite-galois-restriction` 限制同态的满性 + `def.krull-topology` Krull 拓扑 + `def.profinite-group` 投射有限群 + `def.product-topology` 积拓扑 → `thm.galois-group-inverse-limit` Galois 群是有限 Galois 群的逆极限

给定相容族 $(\sigma_L)_L$，对 $x\in E$ 选取包含 $x$ 的 $L$，令 $\sigma(x)=\sigma_L(x)$。若另选 $M$，在共同上界中限制到两边，所得取值相同。将两个元素放在同一个有限 Galois 中间域中，就能验证加法和乘法。各层自同构都逐点固定 $F$，故所得映射也固定 $F$。因为群同态保持逆元，各层限制映射把 $\sigma_M^{-1}$ 送到 $\sigma_L^{-1}$，所以逐项取逆仍得到相容族。相应映射在每个 $L$ 上都与 $\sigma$ 互逆，故在 $E$ 上互逆。因此同态也是满

> 续见 proofs/imp.galois-group-inverse-limit.3.md
