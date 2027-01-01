# 取左不变分布过单位元的极大积分叶
`imp.lieg-subalgebra` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.involutive-frame` 对合性的局部标架判据 + `thm.frobenius` Frobenius 定理 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.lie-subgroup` Lie 子群 + `lem.maximal-integral-leaf-weakly-embedded` 极大积分叶的弱嵌入性质 → `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群

把它用于 $H\times H\to G$、$(a,b)\mapsto ab$ 和 $H\to G$、$a\mapsto a^{-1}$，知 $H$ 的乘法与取逆光滑。包含映射 $i$ 是浸入，所以 $H$ 是连通 Lie 子群。由 `prop.lie-group-hom-differential`，$\mathrm di_e$ 是单的 Lie 代数同态，它的像是 $D_e=\mathfrak h$。

> 续见 proofs/imp.lieg-subalgebra.6.md
