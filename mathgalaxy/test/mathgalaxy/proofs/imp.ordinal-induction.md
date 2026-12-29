# 在 $\alpha+1$ 上作归纳，再按序数的三类分步
`imp.ordinal-induction` · 推出 · strong 边 · 根 `../`

`thm.wellorder-induction` 良序集上的超限归纳 + `lem.ordinal-elements` 序数的元素与传递子集 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `ax.sep` 分离公理模式 → `thm.ordinal-induction` 序数上的超限归纳

**第 1 条。** 设条件成立，任取序数 $\alpha$。由 `prop.ordinal-successor-limit`，$\alpha+1$ 是序数，隶属关系在它上面是严格良序。由 `ax.sep` 取
$$S=\{\beta\in\alpha+1:P(\beta)\}.$$
设 $\beta\in\alpha+1$，且 $\alpha+1$ 中排在 $\beta$ 之前的元素都属于 $S$。由 `lem.ordinal-elements`，这些元素恰是全部 $\gamma<\beta$，所以由条件得 $P(\beta)$，即 $\beta\in S$。对良序集 $\alpha+1$ 应用 `thm.wellorder-induction`，得 $S=\alpha+1$。特别地 $P(\alpha)$ 成立。

> 续见 proofs/imp.ordinal-induction.2.md
