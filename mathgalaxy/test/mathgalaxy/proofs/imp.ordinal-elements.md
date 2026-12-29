# 在差集中取最小元
`imp.ordinal-elements` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `ax.sep` 分离公理模式 → `lem.ordinal-elements` 序数的元素与传递子集

设 $\alpha$ 是序数。

**第 1 条。** 设 $\gamma\in\alpha$。由 $\alpha$ 传递得 $\gamma\subseteq\alpha$，所以 $\gamma=\{x\in\alpha:x\in\gamma\}$，而且 $\in$ 限制到 $\gamma$ 仍是严格良序。再设 $x\in y\in\gamma$。由 $\gamma\subseteq\alpha$ 得 $y\in\alpha$，再由 $\alpha$ 传递得 $x\in\alpha$。于是 $x,y,\gamma$ 都是 $\alpha$ 的元素。$\in$ 在 $\alpha$ 上是严格序，故由 $x\in y\in\gamma$ 得 $x\in\gamma$。这说明 $\gamma$ 传递，所以 $\gamma$ 是序数。

**第 2 条。** 设 $\beta\subseteq\alpha$ 是传递集。$\in$ 限制到 $\beta$ 仍是严格良序，故 $\beta$ 是序数。设 $\beta\ne\alpha$。由 `ax.sep` 取出差集 $\alpha\setminus\beta$，它非空，令 $b$ 为其中的最小元。下面证明 $\beta=b$。

> 续见 proofs/imp.ordinal-elements.2.md
