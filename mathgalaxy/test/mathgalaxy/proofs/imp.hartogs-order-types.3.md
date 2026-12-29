# 收集子集上所有良序的序型
`imp.hartogs-order-types` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.wellorder-ordinal` 良序集的序型 + `ax.repl` 替换公理模式 + `thm.ordinal-trichotomy` 序数可比 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `thm.product` 笛卡尔积存在 → `thm.hartogs` Hartogs 定理

**$A$ 不能单射进 $X$。** 假如有单射 $A\to X$，把 $A$ 的良序沿它搬到像上，就得到 $X$ 的一个子集上的良序，其序型为 $A$，于是 $A\in A$。但隶属关系在序数 $A$ 上非自反，矛盾。

**最小性。** 每个 $\beta\in A$ 都是 $X$ 的某个子集上的良序的序型，因而能单射进 $X$。所以不能单射进 $X$ 的序数都不属于 $A$，由三歧性，它们等于 $A$ 或以 $A$ 为元素。故 $A$ 就是所求的最小序数 $\aleph(X)$。∎
