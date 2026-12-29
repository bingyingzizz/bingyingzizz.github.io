# 从有限正规闭包组成的有向族拼接自同构
`imp.galois-group-inverse-limit` · 推出 · strong 边 · 根 `../`

`lem.finite-galois-subextensions` Galois 扩张是有限 Galois 子扩张的有向并 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `cor.infinite-galois-restriction` 限制同态的满性 + `def.krull-topology` Krull 拓扑 + `def.profinite-group` 投射有限群 + `def.product-topology` 积拓扑 → `thm.galois-group-inverse-limit` Galois 群是有限 Galois 群的逆极限

由有限 Galois 子扩张的有向并引理，各有限 Galois 中间域覆盖 $E$，并且任意两个都有共同上界。

由有限 Galois 扩张判据，$\operatorname{Gal}(L/F)$ 是有限群。由限制同态定理，若 $L\subseteq M$，就有从 $M$ 的群到 $L$ 的群的限制满射。限制两次等于直接限制，因此这些群组成逆系统。每个 $\sigma\in G=\operatorname{Gal}(E/F)$ 给出相容族 $(\sigma|_L)_L$，这定义了群同态。因为每个元素都在某个 $L$ 中，此同态单射。

> 续见 proofs/imp.galois-group-inverse-limit.2.md
