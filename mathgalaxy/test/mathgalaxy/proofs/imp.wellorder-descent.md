# 对序列值域取最小元，再考察无最小元的子集
`imp.wellorder-descent` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `def.total-order` 全序集 + `def.dependent-choice` 依赖选择原理 → `prop.wellorder-descent` 良序与严格递减序列

若 $x_0\succ x_1\succ\cdots$，则值域中每个 $x_n$ 的下一个值都更小，这个非空子集没有最小元，违反良序性。

反过来，设全序集中有非空子集 $A$ 没有最小元。每个 $x\in A$ 都不是最小元，故有 $y\in A$ 不满足 $x\preceq y$，由全序性得 $y\prec x$。在 $A$ 上取关系 $xRy\iff y\prec x$，则每个元素都有后继。任取 $x_0\in A$，由 `def.dependent-choice` 得到序列 $(x_n)$ 满足 $x_n R x_{n+1}$，即 $x_{n+1}\prec x_n$。这是无穷严格递减序列，矛盾。
