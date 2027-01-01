# 先证正测度非负函数换元，再对 Jordan 分解作差
`imp.rn-change-of-measure` · 推出 · strong 边 · 根 `../`

`thm.jordan-decomposition` Jordan 分解定理 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.ac-and-variations` 绝对连续与变差 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `def.integral-complex` 复函数的积分 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `prop.total-variation-basics` 全变差的基本性质 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-real` 扩充实值函数的积分 → `prop.rn-change-of-measure` RN 导数换测度公式

$\nu^\pm$ 都可积。按 `def.integral-signed-measure`，有
$$\int g\,d\nu=\int g\,d\nu^+-\int g\,d\nu^-=\int gh_+\,d\mu-\int gh_-\,d\mu.$$
最后一

> 续见 proofs/imp.rn-change-of-measure.14.md
