# 收集子集上所有良序的序型
`imp.hartogs-order-types` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.wellorder-ordinal` 良序集的序型 + `ax.repl` 替换公理模式 + `thm.ordinal-trichotomy` 序数可比 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `thm.product` 笛卡尔积存在 → `thm.hartogs` Hartogs 定理

**$A$ 是序数。** 设 $\beta\in\alpha\in A$，其中 $\alpha$ 是 $(D,R)$ 的序型。由 `lem.ordinal-elements`，$\beta$ 是序数，也是 $\alpha$ 的初始段。序同构把初始段 $\beta$ 送到 $D$ 的一个子集，这个子集带上 $R$ 的限制，序型就是 $\beta$，故 $\beta\in A$。所以 $A$ 是传递集。$A$ 的元素都是序数，由 `thm.ordinal-trichotomy`，隶属关系在集合 $A$ 上是严格良序。因此 $A$ 满足 `def.ordinal` 定义中的两个条件，它是序数。

> 续见 proofs/imp.hartogs-order-types.3.md
