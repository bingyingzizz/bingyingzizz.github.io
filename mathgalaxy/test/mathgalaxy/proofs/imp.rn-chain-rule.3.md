# 对正负变差分别换元，用 Radon–Nikodym 唯一性合并密度
`imp.rn-chain-rule` · 推出 · strong 边 · 根 `../`

`thm.jordan-decomposition` Jordan 分解定理 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.ac-and-variations` 绝对连续与变差 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.rn-change-of-measure` RN 导数换测度公式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `def.integral-real` 扩充实值函数的积分 → `prop.rn-chain-rule` Radon–Nikodym 导数的链式法则

两个非负密度中仍至少一个可积，所以差 $(h_+-h_-)k$ 广义可积并表示 $\nu$。由 Radon–Nikodym 唯一性，它等于 $d\nu/d\lambda$，等式在 $\lambda$ 几乎处处成立。更换 $d\nu/d\mu$ 的有限值代表只影响某个 $\mu$ 零集 $Z$。由于 $\int_Z k\,d\lambda=\mu(Z)=0$ 且 $k\ge0$，由 `prop.integral-zero-iff` 知 $k$ 在 $Z$ 上 $\lambda$ 几乎处处为零。故更换代表也不影响乘积的 $\lambda$ 几乎处处相等类。
