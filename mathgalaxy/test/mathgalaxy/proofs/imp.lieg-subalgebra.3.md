# 取左不变分布过单位元的极大积分叶
`imp.lieg-subalgebra` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.involutive-frame` 对合性的局部标架判据 + `thm.frobenius` Frobenius 定理 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.lie-subgroup` Lie 子群 + `lem.maximal-integral-leaf-weakly-embedded` 极大积分叶的弱嵌入性质 → `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群

**$H$ 是子群。** 由链式法则，每个左平移都保持 $D$，它又是微分同胚，故把叶映成叶。若 $h\in H$，则 $hH$ 是过 $h$ 的叶，所以 $hH=H$。于是 $H$ 对乘法封闭。又因 $e\in H=hH$，存在 $h_1\in H$ 使 $hh_1=e$，即 $h^{-1}\in H$。

> 续见 proofs/imp.lieg-subalgebra.4.md
