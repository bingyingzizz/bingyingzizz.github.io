# 可微的定义 $\implies$ 链式法则（线性映射的复合）
`imp.chain-rule-multi` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `def.jacobian` Jacobi 矩阵 + `prop.differential-directions` 全微分决定方向导数 + `def.matrix-operations` 矩阵的加法与乘法 + `def.bounded-operator` 有界线性算子 → `thm.chain-rule-multi` 多元链式法则

两式相加得 $R(h) = o(\|h\|)$。于是 $g \circ f$ 在 $a$ 可微，且导数正是线性映射 $M \circ L = Dg(f(a)) \circ Df(a)$（由全微分的唯一性）。由 `prop.differential-directions`，各全微分作用在标准基上的像正是相应 Jacobi 矩阵的列。对定义域的每个标准基向量先作用内层导数，再对所得的列向量作用外层导数，按矩阵乘法定义即得 $J_{g \circ f}(a) = J_g(f(a))J_f(a)$。

> 续见 proofs/imp.chain-rule-multi.5.md
