# 一元微积分基本定理 $\implies$ Stokes 定理
`imp.tu-stokes` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `thm.smooth-partition-unity` 光滑单位分解 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `thm.stokes` Stokes 定理

**较弱正则性。** 对紧致情形仍可作同样的光滑单位分解，内部的换卡用 `prop.pullback-forms` 对 $C^1$ 形式的交换公式；乘积微分中的额外项由形式的连续性可积。将每个半空间图卡内的紧支形式延零后，在 $x^n\le-\varepsilon$ 上应用上述逐项积分，此处只需 $C^1$。令 $\varepsilon\downarrow0$，内部积分由绝对可积性收敛，平移边界上的系数由紧支和连续性一致收敛到边界值，故边界积分也收敛。
