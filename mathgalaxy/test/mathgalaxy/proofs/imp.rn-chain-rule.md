# 对正负变差分别换元，用 Radon–Nikodym 唯一性合并密度
`imp.rn-chain-rule` · 推出 · strong 边 · 根 `../`

`thm.jordan-decomposition` Jordan 分解定理 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.ac-and-variations` 绝对连续与变差 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.rn-change-of-measure` RN 导数换测度公式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `def.integral-real` 扩充实值函数的积分 → `prop.rn-chain-rule` Radon–Nikodym 导数的链式法则

由 `thm.jordan-decomposition`，$\nu=\nu^+-\nu^-$，两部分互相奇异且至少一个有限。它们均为 $\sigma$ 有限正测度，且由绝对连续性与变差的关系知 $\nu^\pm\ll\mu$。又 $\mu\ll\lambda$，故 $\nu^\pm\ll\lambda$ 且 $\nu\ll\lambda$。

> 续见 proofs/imp.rn-chain-rule.2.md
