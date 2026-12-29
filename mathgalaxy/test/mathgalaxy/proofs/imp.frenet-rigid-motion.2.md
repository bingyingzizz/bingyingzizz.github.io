# 对变换后的曲线求导，用叉积在正交矩阵下的公式算副法向
`imp.frenet-rigid-motion` · 推出 · strong 边 · 根 `../`

`def.frenet-frame` 曲率与挠率 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.cross-product-laws` 叉积的运算律 + `thm.derivative-rules` 求导法则 + `def.arc-length` 弧长 + `prop.unit-speed-parametrization` 单位速参数的存在与唯一性 → `prop.frenet-rigid-motion` 曲率与挠率的刚体运动不变性

**一般正则曲线。** 由 $(F\circ\gamma)'=R\gamma'$ 得 $\|(F\circ\gamma)'\|=\|\gamma'\|>0$，所以 $F\circ\gamma$ 正则，且两曲线从同一点量起的弧长函数 $s$ 相同。由 `prop.unit-speed-parametrization`，$\alpha=\gamma\circ s^{-1}$ 是单位速 $C^2$ 曲线。又 $F\circ\gamma\circ s^{-1}=F\circ\alpha$，两条曲线的曲率、标架和挠率按 `def.frenet-frame` 分别取自单位速曲线 $F\circ\alpha$ 与 $\alpha$ 在 $s(t)$ 处的值。

> 续见 proofs/imp.frenet-rigid-motion.3.md
