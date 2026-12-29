# 用拉回验证换卡相容性，用截断函数证明唯一性
`dep.mf3-dm-pullback` · 推出 · strong 边 · 根 `../`

`prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `def.exterior-derivative-manifold` 流形上的外微分 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.exterior-derivative-manifold` 外微分的良定性与运算律

**全局唯一性。** 设 $D'$ 是在全局形式上满足四条公理的算子。对 $p\in U$，取从属于 $\{U,M\setminus\{p\}\}$ 的光滑单位分解。对应 $U$ 的函数 $\chi$ 支撑在 $U$ 内，在 $p$ 的某个邻域恒为一，因为另一函数的支撑不含 $p$。若全局形式 $\eta$ 在 $U$ 上为零，则

$$0=D'(\chi\eta)=d\chi\wedge\eta+\chi D'\eta.$$

在 $p$ 处得到 $(D'\eta)_p=0$。所以 $D'$ 在一点的取值只依赖该点附近的形式。

> 续见 proofs/dep.mf3-dm-pullback.4.md
