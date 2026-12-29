# 可微的定义 $\implies$ 链式法则（线性映射的复合）
`imp.chain-rule-multi` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `def.jacobian` Jacobi 矩阵 + `prop.differential-directions` 全微分决定方向导数 + `def.matrix-operations` 矩阵的加法与乘法 + `def.bounded-operator` 有界线性算子 → `thm.chain-rule-multi` 多元链式法则

记 $L := Df(a)$、$M := Dg(b)$（$b = f(a)$）。由可微的定义存在函数 $\varepsilon, \eta$（在零处均取零）使

$$f(a + h) = f(a) + L(h) + \varepsilon(h)\,\|h\|, \qquad \|\varepsilon(h)\| \to 0;$$
$$g(b + k) = g(b) + M(k) + \eta(k)\,\|k\|, \qquad \|\eta(k)\| \to 0.$$

**第一步：估计 $k := f(a+h) - f(a)$ 的大小。** 由第一式

> 续见 proofs/imp.chain-rule-multi.2.md
