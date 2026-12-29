# 在差集中取最小元
`imp.ordinal-elements` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `ax.sep` 分离公理模式 → `lem.ordinal-elements` 序数的元素与传递子集

- 设 $x\in\beta$，则 $x,b\in\alpha$，所以 $x\in b$、$x=b$、$b\in x$ 至少有一个成立。若 $x=b$，则 $b\in\beta$。若 $b\in x$，由 $\beta$ 传递也得 $b\in\beta$。这都与 $b\notin\beta$ 矛盾，故 $x\in b$。
- 设 $x\in b$。由 $\alpha$ 传递得 $x\in\alpha$。假如 $x\notin\beta$，则 $x$ 是 $\alpha\setminus\beta$ 中比 $b$ 更小的元素，矛盾。故 $x\in\beta$。

于是 $\beta=b\in\alpha$。∎
