# 验证后继与并集传递，再按有无最大元分类
`imp.ordinal-successor-limit` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `def.limit-ordinal` 后继序数与极限序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.ordinal-trichotomy` 序数可比 + `ax.union` 并集公理 + `ax.pair` 配对公理 → `prop.ordinal-successor-limit` 序数的后继、上确界与分类

**第 4 条。** 设 $\lambda$ 是极限序数，$\alpha<\lambda$。由第 1 条，$\alpha+1\le\lambda$。由第 3 条，$\lambda$ 不是后继序数，故 $\alpha+1<\lambda$。

设每个 $\alpha<\lambda$ 都满足 $\alpha+1<\lambda$，则 $\alpha\in\alpha+1\in\lambda$，故 $\alpha\in\bigcup\lambda$，得 $\lambda\subseteq\bigcup\lambda$。由 $\lambda$ 传递又有 $\bigcup\lambda\subseteq\lambda$，所以 $\lambda=\bigcup\lambda$。

设 $\lambda=\bigcup\lambda$。每个 $\alpha\in\lambda$ 都属于某个 $\beta\in\lambda$，因而不是最大元。$\lambda$ 非零且没有最大元，是极限序数。∎
