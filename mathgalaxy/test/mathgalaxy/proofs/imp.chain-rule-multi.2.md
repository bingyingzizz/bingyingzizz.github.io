# 可微的定义 $\implies$ 链式法则（线性映射的复合）
`imp.chain-rule-multi` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `def.jacobian` Jacobi 矩阵 + `prop.differential-directions` 全微分决定方向导数 + `def.matrix-operations` 矩阵的加法与乘法 + `def.bounded-operator` 有界线性算子 → `thm.chain-rule-multi` 多元链式法则

$$\|k\| \le \bigl( \|L\| + \|\varepsilon(h)\| \bigr)\|h\| \le (\|L\| + 1)\,\|h\|$$
对充分小的 $h$ 成立；特别地 $k \to 0$（$h \to 0$）。

**第二步：代入。**

$$(g \circ f)(a + h) = g\bigl( b + k \bigr) = g(b) + M(k) + \eta(k)\,\|k\| = (g \circ f)(a) + (M \circ L)(h) + \underbrace{M\bigl(\varepsilon(h)\|h\|\bigr) + \eta(k)\,\|k\|}_{=: R(h)}$$

> 续见 proofs/imp.chain-rule-multi.3.md
