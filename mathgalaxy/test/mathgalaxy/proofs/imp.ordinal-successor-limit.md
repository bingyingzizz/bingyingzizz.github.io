# 验证后继与并集传递，再按有无最大元分类
`imp.ordinal-successor-limit` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `def.limit-ordinal` 后继序数与极限序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.ordinal-trichotomy` 序数可比 + `ax.union` 并集公理 + `ax.pair` 配对公理 → `prop.ordinal-successor-limit` 序数的后继、上确界与分类

先说明一个事实：**由序数组成的传递集是序数**。因为由 `thm.ordinal-trichotomy`，隶属关系在序数集合上是严格良序。

**第 1 条。** 由 `ax.pair` 和 `ax.union`，$\alpha+1=\alpha\cup\{\alpha\}$ 是集合。由 `lem.ordinal-elements`，它的元素都是序数。设 $x\in\alpha+1$，则 $x\in\alpha$ 或 $x=\alpha$，两种情形都有 $x\subseteq\alpha\subseteq\alpha+1$，故 $\alpha+1$ 传递，它是序数。显然 $\alpha<\alpha+1$。设序数 $\beta$ 满足 $\alpha<\beta$，则 $\alpha\subseteq\beta$ 且 $\alpha\in\beta$，所以 $\alpha+1\subseteq\beta$，由三歧性定理得 $\alpha+1\le\beta$。

> 续见 proofs/imp.ordinal-successor-limit.2.md
