# 对正负变差分别换元，用 Radon–Nikodym 唯一性合并密度
`imp.rn-chain-rule` · 推出 · strong 边 · 根 `../`

`thm.jordan-decomposition` Jordan 分解定理 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.ac-and-variations` 绝对连续与变差 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `prop.finite-integral-consequences` 积分有限的后果 + `def.integral-complex` 复函数的积分 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `prop.total-variation-basics` 全变差的基本性质 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `def.integral-real` 扩充实值函数的积分 → `prop.rn-chain-rule` Radon–Nikodym 导数的链式法则

$$\int g\,d\nu=\int g\,d\nu^+-\int g\,d\nu^-=\int gh_+\,d\mu-\int gh_-\,d\mu.$$
最后一步对两部分分别使用正测度换元公式，所以 $gh_+$ 与 $gh_-$ 都可积。对实部和虚部用积分的线

> 续见 proofs/imp.rn-chain-rule.12.md
