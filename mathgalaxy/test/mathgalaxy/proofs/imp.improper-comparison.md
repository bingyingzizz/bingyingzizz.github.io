# 反常积分的定义 + Cauchy 准则 $\implies$ 比较判敛
`imp.improper-comparison` · 推出 · strong 边 · 根 `../`

`def.improper-integral` 反常积分 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 → `prop.improper-comparison` 反常积分的比较判敛

以无穷区间 $\int_a^{+\infty}$ 为例（有限右端点的情形把 $R \to \infty$ 换成 $\varepsilon \to 0^{+}$，逐端处理；有多个反常端点时先分段，分别检验）。记 $I(R) := \int_a^{R} f$。

> 续见 proofs/imp.improper-comparison.2.md
