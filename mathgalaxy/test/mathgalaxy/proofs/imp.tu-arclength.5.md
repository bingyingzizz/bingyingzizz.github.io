# 对弧长函数求逆并比较单位速度
`imp.tu-arclength` · 推出 · strong 边 · 根 `../`

`def.regular-curve` 正则曲线 + `def.arc-length` 弧长 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `thm.monotone-inverse` 反函数连续 + `thm.derivative-rules` 求导法则 + `thm.ivt` 介值定理 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 → `prop.unit-speed-parametrization` 单位速参数的存在与唯一性

**唯一性。** 把两条单位速曲线记为 $\gamma_i=\gamma\circ s_i^{-1}$，令 $\varphi=s_2\circ s_1^{-1}$。它是区间之间的 $C^1$ 映射，且 $\gamma_1=\gamma_2\circ\varphi$。由链式法则并取模得 $|\varphi'|=1$。$\varphi'$ 连续，若它同时取到 $1$ 和 $-1$，由 `thm.ivt` 就有零点，矛盾。故 $\varphi'$ 恒等于某个 $\varepsilon\in\{1,-1\}$。由 `cor.constant-iff-zero-derivative`，$\varphi(\sigma)-\varepsilon\sigma$ 为常数 $C$。代入 $\sigma=s_1(t)$ 即得 $s_2=\varepsilon s_1+C$。两

> 续见 proofs/imp.tu-arclength.6.md
