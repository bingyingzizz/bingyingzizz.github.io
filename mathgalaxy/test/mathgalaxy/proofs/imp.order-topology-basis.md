# 计算开射线的有限交
`imp.order-topology-basis` · 推出 · strong 边 · 根 `../`

`def.order-topology` 序拓扑 + `def.topology-base` 基与子基 → `prop.order-topology-basis` 序拓扑的标准基

按定义，全体开射线是序拓扑的子基，所以它们的有限交（含空交 $X$）构成一组基。有限多个左射线 $(-\infty,b_i)$ 的交是 $(-\infty,\min_i b_i)$，有限多个右射线 $(a_j,+\infty)$ 的交是 $(\max_j a_j,+\infty)$。因此每个有限交都是 $X$、一条开射线，或
$$(a,+\infty)\cap(-\infty,b)=(a,b),$$
当 $a\ge b$ 时最后一个集合为空。反过来，所列集合都是至多两条开射线的交。这就得到第一组基。

再设 $X$ 既无最小元也无最大元。任取这组基的成员 $B$ 和 $x\in B$，取 $c,d\in X$ 使 $c<x<d$。当 $B$ 为 $X$、$(-\infty,b)$、$(a,+\infty)$ 时，依次取 $(c,d)$、$(c,b)$、$(a,d)$，它们都含 $x$ 且包含于 $B$。故 $B$ 是开区间之并，从而每个开集都是开区间之并。
