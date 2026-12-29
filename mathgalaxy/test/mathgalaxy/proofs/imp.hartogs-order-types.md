# 收集子集上所有良序的序型
`imp.hartogs-order-types` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.wellorder-ordinal` 良序集的序型 + `ax.repl` 替换公理模式 + `thm.ordinal-trichotomy` 序数可比 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `thm.product` 笛卡尔积存在 → `thm.hartogs` Hartogs 定理

考虑所有满足 $D\subseteq X$ 且 $R$ 是 $D$ 上良序的二元组 $(D,R)$。由 `ax.power` 和 `thm.product` 先构造容纳所有候选二元组的集合，再用 `ax.sep` 筛出满足条件的二元组。它们构成 $\mathcal P(X)\times\mathcal P(X\times X)$ 的一个子集。由 `thm.wellorder-ordinal`，每个二元组有唯一的序数序型。用 `ax.repl` 收集这些序型，得到集合 $A$。

> 续见 proofs/imp.hartogs-order-types.2.md
