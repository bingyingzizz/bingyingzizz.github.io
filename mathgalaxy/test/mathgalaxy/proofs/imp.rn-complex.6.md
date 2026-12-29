# 把实部与虚部分成四个有限正测度，再合并密度和奇异部分
`imp.rn-complex` · 推出 · strong 边 · 根 `../`

`def.complex-measure` 复测度 + `def.signed-measure` 符号测度 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `def.mutually-singular` 相互奇异 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrals-equal-iff` 何时两个函数积分处处相同 → `thm.rn-complex` 复测度的 Radon–Nikodym

**合并。** 用下标 $k=1,2$ 区分上述两次分解，令 $g_k=h_k^+-h_k^-$、$\lambda_k=\rho_{k,s}^+-\rho_{k,s}^-$。由实积分的线性性和复积分的定义，$f=g_1+ig_2$ 可积，且
$$d\nu=d\lambda+f\,d\mu,\qquad \lambda=\lambda_1+i\lambda_2.$$
在

> 续见 proofs/imp.rn-complex.7.md
