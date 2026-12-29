# 沿单位圆连续选值及指数周期
`imp.q22-complex-power` · 推出 · strong 边 · 根 `../`

`def.logarithm-branch` 对数与幂的分支 + `thm.ivt` 介值定理 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `prop.complex-power-global-branch` 复幂的全局分支

由 `def.logarithm-branch` 给出的所有幂值，若去心复平面上存在连续分支 $F$，令 $z=e^{it}$。比值 $F(e^{it})e^{-i\alpha t}$ 连续，且只取 $\{e^{2\pi i k\alpha}:k\in\mathbb Z\}$ 中的值，所以是常数。事实上，若有两个不同值，实部或虚部由 `thm.ivt`（介值定理）会取遍一段非退化区间，与可数性矛盾。比较 $t=0,2\pi$ 得 $e^{2\pi i\alpha}=1$，由 `prop.complex-exp-polar` 的周期与模长公式得 $\alpha\in\mathbb Z$。反之，整数幂本身单值全纯。
