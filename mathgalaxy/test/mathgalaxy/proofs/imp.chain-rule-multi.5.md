# 可微的定义 $\implies$ 链式法则（线性映射的复合）
`imp.chain-rule-multi` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `def.jacobian` Jacobi 矩阵 + `prop.differential-directions` 全微分决定方向导数 + `def.matrix-operations` 矩阵的加法与乘法 + `def.bounded-operator` 有界线性算子 → `thm.chain-rule-multi` 多元链式法则

∎

> 第三步用 $\|k\|=O(\|h\|)$ 把 $o(\|k\|)$ 估成 $o(\|h\|)$。外层函数只需在 $f(a)$ 处可微，不能假定它在附近各点也可微。代入的增量是 $k=f(a+h)-f(a)$，它和 $h$ 甚至可能属于不同维数的空间。
