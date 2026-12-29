# 验证后继与并集传递，再按有无最大元分类
`imp.ordinal-successor-limit` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `def.limit-ordinal` 后继序数与极限序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.ordinal-trichotomy` 序数可比 + `ax.union` 并集公理 + `ax.pair` 配对公理 → `prop.ordinal-successor-limit` 序数的后继、上确界与分类

**第 2 条。** 由 `ax.union`，$\bigcup A$ 是集合。它的元素是 $A$ 中序数的元素，因而都是序数。设 $x\in y\in\bigcup A$，取 $\alpha\in A$ 使 $y\in\alpha$，由 $\alpha$ 传递得 $x\in\alpha$，故 $x\in\bigcup A$。所以 $\bigcup A$ 是序数。每个 $\alpha\in A$ 都满足 $\alpha\subseteq\bigcup A$，即 $\alpha\le\bigcup A$。若序数 $\gamma$ 满足 $\alpha\le\gamma$ 对每个 $\alpha\in A$ 成立，则每个这样的 $\alpha$ 都是 $\gamma$ 的子集，于是 $\bigcup A\subseteq\gamma$，即 $\bigcup A\le\gamma$。

> 续见 proofs/imp.ordinal-successor-limit.3.md
