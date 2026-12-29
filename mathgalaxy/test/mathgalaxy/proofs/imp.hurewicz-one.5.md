# 在每条奇异边两端接上通往基点的道路，构造逆同态
`imp.hurewicz-one` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `prop.pi1-group` π₁ 是群 + `lem.path-product` 道路拼接的算律 + `def.singular-homology` 奇异同调群 + `def.path-connected` 道路连通 + `prop.abelianization` 交换化 → `thm.hurewicz-one` 一维 Hurewicz 定理

**互逆。** 对基于 $x_0$ 的闭道路，两端只添了常值道路，故 $\bar T\bar h=1$。反过来，若 $z=\sum n_a a$ 是闭链，则把每条边接回基点得到的链模边界等于
$$z+\sum_{a:x\to y} n_a(p_x-p_y).$$
每个 $p_x$ 的系数恰为 $\partial z$ 在 $x$ 处系数的相反数，故附加项相消。这样 $\bar h\bar T=1$，从而 $h$ 满且其核就是交换化投影的核。
