# 用拉回验证换卡相容性，用截断函数证明唯一性
`dep.mf3-dm-pullback` · 推出 · strong 边 · 根 `../`

`prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `def.exterior-derivative-manifold` 流形上的外微分 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.exterior-derivative-manifold` 外微分的良定性与运算律

**坐标开集。** 在每张卡中按 `def.exterior-derivative-manifold` 的坐标公式定义局部算子 $D$。它在函数上给出通常的微分，实线性、分次乘积法则与 $D^2=0$ 由 `prop.exterior-derivative-laws` 给出。反过来，任何满足这四条公理的局部算子都使 $D(\mathrm dx^i)=D^2x^i=0$，故按乘积法则只能给出上述公式。

> 续见 proofs/dep.mf3-dm-pullback.2.md
