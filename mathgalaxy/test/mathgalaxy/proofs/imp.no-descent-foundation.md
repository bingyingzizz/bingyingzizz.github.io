# 从没有极小元的集合中逐项选取
`imp.no-descent-foundation` · 推出 · strong 边 · 根 `../`

`def.dependent-choice` 依赖选择原理 + `thm.product` 笛卡尔积存在 + `ax.sep` 分离公理模式 → `prop.no-descent-foundation` 无隶属下降链推出正则公理

证逆否命题。设有非空集合 $A$，使每个 $x\in A$ 都满足 $x\cap A\ne\emptyset$，即存在 $y\in A$ 满足 $y\in x$。由 `thm.product` 与 `ax.sep`，
$$R=\{(x,y)\in A\times A:y\in x\}$$
是 $A$ 上的二元关系，且 $A$ 的每个元素都有后继。任取 $x_0\in A$，由 `def.dependent-choice` 得到序列 $(x_n)$，使每个 $n$ 都有 $x_nRx_{n+1}$，即 $x_{n+1}\in x_n$。这是一条无穷隶属下降链。

所以，若没有这样的链，每个非空集合 $A$ 都有元素 $x$ 满足 $x\cap A=\emptyset$。
