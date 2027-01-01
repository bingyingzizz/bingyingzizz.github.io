# 取左不变分布过单位元的极大积分叶
`imp.lieg-subalgebra` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.involutive-frame` 对合性的局部标架判据 + `thm.frobenius` Frobenius 定理 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.lie-subgroup` Lie 子群 + `lem.maximal-integral-leaf-weakly-embedded` 极大积分叶的弱嵌入性质 → `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群

**左不变分布。** 对 $x\in G$ 令 $D_x=\mathrm d(L_x)_e(\mathfrak h)$。取 $\mathfrak h$ 的基 $v_1,\ldots,v_k$，由 `prop.left-invariant-fields`，它们生成的左不变向量场 $\tilde v_1,\ldots,\tilde v_k$ 是 $D$ 的光滑整体标架，且 $[\tilde v_i,\tilde v_j]$ 由 $[v_i,v_j]\in\mathfrak h$ 生成，仍取值于 $D$。由 `prop.involutive-frame`，$D$ 对合。由 `thm.frobenius` 的平坦坐标和 

> 续见 proofs/imp.lieg-subalgebra.2.md
