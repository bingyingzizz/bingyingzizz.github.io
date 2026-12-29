# 对弧长函数求逆并比较单位速度
`imp.tu-arclength` · 推出 · strong 边 · 根 `../`

`def.regular-curve` 正则曲线 + `def.arc-length` 弧长 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `thm.monotone-inverse` 反函数连续 + `thm.derivative-rules` 求导法则 + `thm.ivt` 介值定理 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 → `prop.unit-speed-parametrization` 单位速参数的存在与唯一性

设 $\sigma\to\sigma_0$，$\sigma\ne\sigma_0$，则 $h(\sigma)\to h(\sigma_0)$，且 $h$ 的差商是 $s$ 在 $h(\sigma),h(\sigma_0)$ 之间的差商的倒数。取极限得
$$h'(\sigma)=\frac1{\lVert\gamma'(h(\sigma))\rVert},$$
右端连续，故 $h\in C^1$。令 $\tilde\gamma=\gamma\circ h$，由链式法则
$$\tilde\gamma'(\sigma) = \gamma'(h(\sigma))\,h'(\sigma),\qquad \lVert\tilde\gamma'(\sigma)\rVert = 1 .$$
当 $I=[a,b]$、$t_0=a$ 时，$s(a)=0$，

> 续见 proofs/imp.tu-arclength.3.md
