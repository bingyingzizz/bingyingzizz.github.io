# 从示性函数到非负简单函数，再用单调收敛
`imp.tonelli` · 推出 · strong 边 · 根 `../`

`thm.product-measure-sections` 乘积测度由截口给出 + `prop.section-measurable` 截口可测 + `thm.simple-approximation` 简单函数逼近 + `prop.measurable-closure` 可测函数的封闭性 + `thm.termwise-integration` 逐项积分 + `thm.mct` 单调收敛定理 → `thm.tonelli` Tonelli 定理

由 `thm.simple-approximation` 取非负简单函数 $f_n\uparrow f$。记相应的内积分函数为 $G_n,H_n$。逐截口用单调收敛定理得 $G_n\uparrow G$、$H_n\uparrow H$，由 `prop.measurable-closure`，$G,H$ 可测。对 $\int_XG_n\,d\mu=\int f_n\,dm=\int_YH_n\,d\nu$ 的三项再用单调收敛定理即得结论。
