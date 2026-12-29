# 比较陪集与像点的相等条件
`imp.orbit-coset-bijection` · 推出 · strong 边 · 根 `../`

`prop.stabilizer-subgroup` 稳定子是子群 + `def.orbit` 轨道 + `lem.left-coset-action` 左陪集上的作用与稳定子 + `def.equivariant-map` 等变映射 → `prop.orbit-coset-bijection` 轨道与稳定子陪集的双射

由稳定子的子群性质，可以取左陪集 $gG_x=\{gk:k\in G_x\}$。若 $gG_x=hG_x$，则 $g\in hG_x$，即 $h^{-1}g\in G_x$。反过来，若 $k=h^{-1}g\in G_x$，则 $kG_x=G_x$，因为左乘 $k$ 在子群上有逆映射左乘 $k^{-1}$。于是 $gG_x=hkG_x=hG_x$。

> 续见 proofs/imp.orbit-coset-bijection.2.md
