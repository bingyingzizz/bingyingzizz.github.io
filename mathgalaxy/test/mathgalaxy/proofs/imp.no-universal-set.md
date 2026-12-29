# 在给定集合内实施 Russell 构造
`imp.no-universal-set` · 推出 · strong 边 · 根 `../`

`ax.sep` 分离公理模式 → `prop.no-universal-set` 不存在包含一切集合的集合

对公式 $x\notin x$ 使用 `ax.sep`，令 $R=\{x\in A:x\notin x\}$。由构造，$R\subseteq A$，且对每个 $x$ 都有
$$x\in R\iff(x\in A\wedge x\notin x).$$
若 $R\in A$，将 $x=R$ 代入即得 $R\in R\iff R\notin R$，矛盾。因此 $R\notin A$。

若有集合 $V$ 以所有集合为元素，取 $A=V$，就得到不属于 $V$ 的集合 $R$，矛盾。这个论证无需正则公理。
