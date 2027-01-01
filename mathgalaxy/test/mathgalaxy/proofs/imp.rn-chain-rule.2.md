# 对正负变差分别换元，用 Radon–Nikodym 唯一性合并密度
`imp.rn-chain-rule` · 推出 · strong 边 · 根 `../`

`thm.jordan-decomposition` Jordan 分解定理 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.ac-and-variations` 绝对连续与变差 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.rn-change-of-measure` RN 导数换测度公式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `def.integral-real` 扩充实值函数的积分 → `prop.rn-chain-rule` Radon–Nikodym 导数的链式法则

由 `prop.rn-change-of-measure` 的正测度换元证明，取处处有限的非负密度 $h_\pm=d\nu^\pm/d\mu$，并有 $d\nu/d\mu=h_+-h_-$ 几乎处处（由 Jordan 分解及密度唯一性）。同样可取非负有限值密度 $k=d\mu/d\lambda$。

**链式法则。** 对任意可测 $E$，把 `prop.rn-change-of-measure` 的正测度非负函数公式用于 $u=\mathbf1_E h_\pm$，得到

$$\nu^\pm(E)=\int_E h_\pm\,d\mu=\int_E h_\pm k\,d\lambda.$$

> 续见 proofs/imp.rn-chain-rule.3.md
