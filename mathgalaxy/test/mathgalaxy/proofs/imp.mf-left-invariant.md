# 在单位元处求值，再用推前与括号可交换
`imp.mf-left-invariant` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `def.lie-group` Lie 群 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.differential-chain-rule` 切映射的链式法则 + `def.lie-bracket` Lie 括号 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.left-invariant-fields` 左不变场的求值与括号

**(1) 求值是同构。** 设 $X$ 左不变。在 $X_{gh} = \mathrm{d}(L_{g})_{h}(X_{h})$ 中取 $h = e$，得 $X_{g} = \mathrm{d}(L_{g})_{e}(X_{e})$。于是 $X$ 完全由 $X_{e}$ 决定，$X \mapsto X_{e}$ 单射。

反之给定 $v \in \mathfrak{g}$，令 $\tilde v_{g} := \mathrm{d}(L_{g})_{e}(v)$。由 $L_{gh}=L_g\circ L_h$ 和 `prop.differential-chain-rule`，

> 续见 proofs/imp.mf-left-invariant.2.md
