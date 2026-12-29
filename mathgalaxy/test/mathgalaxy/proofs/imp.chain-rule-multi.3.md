# 可微的定义 $\implies$ 链式法则（线性映射的复合）
`imp.chain-rule-multi` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `def.jacobian` Jacobi 矩阵 + `prop.differential-directions` 全微分决定方向导数 + `def.matrix-operations` 矩阵的加法与乘法 + `def.bounded-operator` 有界线性算子 → `thm.chain-rule-multi` 多元链式法则

**第三步：证明 $R(h) = o(\|h\|)$。** 第一项：$\|M(\varepsilon(h)\|h\|)\| \le \|M\|\,\|\varepsilon(h)\|\,\|h\| = o(\|h\|)$。

第二项：由第一步 $\|k\| \le (\|L\|+1)\|h\|$，又 $k \to 0$ 故 $\|\eta(k)\| \to 0$，于是 $\|\eta(k)\|\,\|k\| \le \|\eta(k)\|(\|L\|+1)\|h\| = o(\|h\|)$。

> 续见 proofs/imp.chain-rule-multi.4.md
