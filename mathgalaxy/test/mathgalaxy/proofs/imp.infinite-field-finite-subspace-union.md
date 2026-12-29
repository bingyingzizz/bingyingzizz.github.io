# 沿一维族逐个排除参数
`imp.infinite-field-finite-subspace-union` · 推出 · strong 边 · 根 `../`

`prop.subspace-criterion` 子空间判据 → `lem.infinite-field-finite-subspace-union` 无限域上有限个真子空间不能覆盖全空间

对真子空间的个数 $r$ 归纳。$r=0$ 时，空并是空集，不含 $V$ 的零向量。$r=1$ 时取该子空间外的一点即可。

对 $r\ge2$，由归纳假设取 $a$ 在前 $r-1$ 个子空间的并之外，并取 $b$ 在第 $r$ 个之外。考虑向量 $a+tb$（$t\in F$）。对 $i<r$，若 $t\ne s$ 时 $a+tb$ 与 $a+sb$ 都在第 $i$ 个子空间中，由子空间判据，相减得到 $(t-s)b$ 仍在其中。乘以 $(t-s)^{-1}$ 得 $b$ 在其中，再减去 $tb$ 得 $a$ 也在其中，矛盾。对第 $r$ 个子空间，同样的相减把 $b$ 放入其中，与 $b$ 的选取矛盾。

因此每个子空间至多排除一个 $t$ 值，而无限域 $F$ 在这个有限的排除集之外还有值。 ∎
