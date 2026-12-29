# 对弧长函数求逆并比较单位速度
`imp.tu-arclength` · 推出 · strong 边 · 根 `../`

`def.regular-curve` 正则曲线 + `def.arc-length` 弧长 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `thm.monotone-inverse` 反函数连续 + `thm.derivative-rules` 求导法则 + `thm.ivt` 介值定理 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 → `prop.unit-speed-parametrization` 单位速参数的存在与唯一性

**弧长函数及其逆。** 速度的模连续，由 `prop.integrable-examples` 在紧子区间上可积。由 `thm.ftc-riemann-part1`，$s$ 为 $C^1$ 且
$$s'(t) = \lVert\gamma'(t)\rVert > 0 .$$
在属于 $I$ 的端点处，单侧差商是连续函数在缩小区间上的平均值，也趋于端点值。由 `prop.derivative-monotone`，$s$ 严格递增。由 `thm.monotone-inverse`，$s(I)$ 是区间，反函数 $h$ 连续。

> 续见 proofs/imp.tu-arclength.2.md
