# 对弧长函数求逆并比较单位速度
`imp.tu-arclength` · 推出 · strong 边 · 根 `../`

`def.regular-curve` 正则曲线 + `def.arc-length` 弧长 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `thm.monotone-inverse` 反函数连续 + `thm.derivative-rules` 求导法则 + `thm.ivt` 介值定理 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 → `prop.unit-speed-parametrization` 单位速参数的存在与唯一性

**高阶可微性。** 设 $\gamma\in C^k$。平方根在正数上光滑，故 $\lVert\gamma'\rVert=\sqrt{\langle\gamma',\gamma'\rangle}$ 为 $C^{k-1}$，$s$ 为 $C^k$。若已知 $h\in C^j$，$1\le j<k$，则上式右端为 $C^j$，故 $h\in C^{j+1}$。逐阶得 $h\in C^k$，从而 $\gamma\circ h\in C^k$。

> 续见 proofs/imp.tu-arclength.5.md
