# 在单位元处求值，再用推前与括号可交换
`imp.mf-left-invariant` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `def.lie-group` Lie 群 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.differential-chain-rule` 切映射的链式法则 + `def.lie-bracket` Lie 括号 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.left-invariant-fields` 左不变场的求值与括号

**(3) $\mathfrak{g}$ 是 Lie 代数。** 按 `def.lie-algebra-of-group` 的括号定义，由 (1)(2)，$[v,w] := [\tilde v,\tilde w]_{e}$ 有意义，且 $[\tilde v,\tilde w]=\widetilde{[v,w]}$。所以在同构 $v\mapsto\tilde v$ 下，$\mathfrak g$ 上的括号对应 $\mathfrak{X}(G)$ 中左不变向量场的括号。双线性、反称与 Jacobi 恒等式由 `prop.vector-fields-lie-algebra` 继承，故 $(\mathfrak{g},[\cdot,\cdot])$ 是 Lie 代数。
