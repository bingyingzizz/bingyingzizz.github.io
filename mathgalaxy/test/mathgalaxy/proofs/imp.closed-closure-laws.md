# 取补把闭集运算转为开集运算
`imp.closed-closure-laws` · 推出 · strong 边 · 根 `../`

`def.closed-set` 闭集与闭包 + `def.neighborhood-basis` 邻域与邻域基 + `def.topology` 拓扑空间与开集 + `prop.de-morgan-sets` 集合的 De Morgan 律 → `prop.closed-closure-laws` 闭集运算与闭包的邻域判据

任意交的补是各补集之并，有限并的补是各补集之交，因而这两种闭集运算所得集合的补均开。空交为全空间，空并为空集。故所有包含 $A$ 的闭集之交本身闭，且按交的定义最小。点 $x$ 不在此交中，等价于存在含 $A$ 但不含 $x$ 的闭集。取补即得到含 $x$ 且与 $A$ 不交的开集，这又等价于存在与 $A$ 不交的邻域，因为每个邻域含一个开邻域。
