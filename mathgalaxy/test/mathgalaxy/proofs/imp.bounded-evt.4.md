# 非空紧度量空间上连续实函数的有界性、确界原理与列紧性 $\implies$ 取到最值
`imp.bounded-evt` · 推出 · strong 边 · 根 `../`

`prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.real-ordered-field` ℝ 是完备有序域 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `thm.squeeze` 夹逼定理 + `prop.limit-basic` 极限的基本性质 + `def.metric-continuity` 度量空间的连续 → `thm.evt` 最值定理

把 $f$ 换成 $-f$ 得最小值。∎

> 第 3 步用极限唯一性。连续性给出子列函数值的极限，第 1 步由 $\sup$ 定义得到的估计和夹逼原理则说明这个极限是上确界。紧性既保证连续函数有界，又在第 2 步保证存在收敛子列。
