# 辐角原理 $\implies$ Rouché 定理
`imp.rouche` · 推出 · strong 边 · 根 `../`

`thm.argument-principle` 辐角原理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.ivt` 介值定理 → `thm.rouche` Rouché 定理

**第三步：它连续。** 被积函数 $(z, t) \mapsto \dfrac{h_t'(z)}{h_t(z)} = \dfrac{f'(z) + t g'(z)}{f(z) + t g(z)}$ 在紧集 $\gamma \times [0, 1]$ 上连续（分母那里 $|f + tg| \ge |f| - |g| > 0$）。对其实部和虚部分别应用 Heine–Cantor 定理，得到二者的一致连续性。复数的模不超过实部与虚部的绝对值之和，所以当两个参数趋近时，相应被积函数之差的模在曲线上的上确界趋于零。积分之差的模至多为曲线长度乘以该上确界，故 $N$ 连续。

> 续见 proofs/imp.rouche.3.md
