# 用拉回验证换卡相容性，用截断函数证明唯一性
`dep.mf3-dm-pullback` · 推出 · strong 边 · 根 `../`

`prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `def.exterior-derivative-manifold` 流形上的外微分 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.exterior-derivative-manifold` 外微分的良定性与运算律

**相容与存在。** 两张卡的转移映射 $F$ 为开集间的微分同胚。两种坐标表示由 $F^*$ 联系，由欧氏开集上的 `prop.pullback-forms`，拉回与外微分交换，$D(F^*\omega)=F^*(D\omega)$，所以两个局部结果在交集上表示同一个形式。也可将算子经 $F^*$ 与其逆共轭，因拉回保持楔积且对函数微分满足链式法则，共轭后的算子仍满足四条公理，由刚证的局部唯一性得出相容性。局部结果遂拼成光滑形式，四条公理都可在卡内验证。

> 续见 proofs/dep.mf3-dm-pullback.3.md
