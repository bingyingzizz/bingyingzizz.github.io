# 把实部与虚部分成四个有限正测度，再合并密度和奇异部分
`imp.rn-complex` · 推出 · strong 边 · 根 `../`

`def.complex-measure` 复测度 + `def.signed-measure` 符号测度 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `def.mutually-singular` 相互奇异 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrals-equal-iff` 何时两个函数积分处处相同 → `thm.rn-complex` 复测度的 Radon–Nikodym

**分解实部与虚部。** 写 $\nu=\nu_1+i\nu_2$。在两两不交的可测集列上，复测度的可加性等式右端绝对收敛，故逐项取实部或虚部都保持可加性。两者都只取有限实数值，所以是有限符号测度。

> 续见 proofs/imp.rn-complex.2.md
