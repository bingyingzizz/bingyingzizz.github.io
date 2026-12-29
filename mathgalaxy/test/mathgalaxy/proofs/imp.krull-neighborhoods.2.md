# 把有限层上的一致写成投射核的陪集
`imp.krull-neighborhoods` · 推出 · strong 边 · 根 `../`

`thm.galois-group-inverse-limit` Galois 群是有限 Galois 群的逆极限 + `lem.profinite-kernel-basis` 投射核构成单位元邻域基 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.product-topology` 积拓扑 → `prop.krull-neighborhoods` Krull 拓扑的邻域基

由投射核邻域基引理，限制到 $K$ 的核 $\operatorname{Gal}(E/K)$ 构成单位元处的邻域基。左乘 $\sigma$ 把这个核送到 $U_K(\sigma)$，因为 $\sigma^{-1}\tau$ 固定 $K$ 当且仅当两者在 $K$ 上一致。在逆极限中，左乘逐坐标作用，每个坐标上都是有限离散群的置换。它和逆置换都把只限制有限个坐标的基本开集拉回为同类开集，故左乘与其逆都连续，左乘是同胚。这就把单位元处的邻域基送到所需的陪集邻域基。每个集合也是有限离散群中一个单点的原像，因而既开又闭。

> 续见 proofs/imp.krull-neighborhoods.3.md
