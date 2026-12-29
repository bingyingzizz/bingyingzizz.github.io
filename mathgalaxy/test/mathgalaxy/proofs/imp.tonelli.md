# 从示性函数到非负简单函数，再用单调收敛
`imp.tonelli` · 推出 · strong 边 · 根 `../`

`thm.product-measure-sections` 乘积测度由截口给出 + `prop.section-measurable` 截口可测 + `thm.simple-approximation` 简单函数逼近 + `prop.measurable-closure` 可测函数的封闭性 + `thm.termwise-integration` 逐项积分 + `thm.mct` 单调收敛定理 → `thm.tonelli` Tonelli 定理

由 `prop.section-measurable`，每个截口都可测。若 $f=\mathbf1_E$，则 $G(x)=\nu(E_x)$、$H(y)=\mu(E^y)$，所求结论正是 `thm.product-measure-sections`。对有限和 $f=\sum_j a_j\mathbf1_{E_j}$，只取正的有限系数。各截口积分是对应截口测度的同系数和，故可测。由 `thm.termwise-integration` 对外层积分逐项求和，即得非负简单函数的结论。

> 续见 proofs/imp.tonelli.2.md
