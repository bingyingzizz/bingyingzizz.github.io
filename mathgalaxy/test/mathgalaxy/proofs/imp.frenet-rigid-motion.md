# 对变换后的曲线求导，用叉积在正交矩阵下的公式算副法向
`imp.frenet-rigid-motion` · 推出 · strong 边 · 根 `../`

`def.frenet-frame` 曲率与挠率 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.cross-product-laws` 叉积的运算律 + `thm.derivative-rules` 求导法则 + `def.arc-length` 弧长 + `prop.unit-speed-parametrization` 单位速参数的存在与唯一性 → `prop.frenet-rigid-motion` 曲率与挠率的刚体运动不变性

由 `thm.derivative-rules` 逐分量求导，$(F\circ\gamma)'=RT$，$(F\circ\gamma)''=RT'$。由 `prop.unitary-matrix-criteria`，$R$ 保持内积和模长，故 $\|RT\|=1$，且 $F\circ\gamma$ 的曲率为 $\|RT'\|=\|T'\|=\kappa$。

若 $\kappa>0$，新曲线的主法向为 $RT'/\kappa=RN$。由 `prop.cross-product-laws`，副法向为
$$(RT)\times(RN)=(\det R)R(T\times N)=(\det R)RB.$$

若 $N\in C^1$，则 $RN\in C^1$。因 $\det R$ 是常数，按 `def.frenet-frame` 的符号，新曲线的挠率为
$$-\langle(\det R)RB',RN\rangle=-(\det R)\langle B',N\rangle=(\det R)\tau.$$

> 续见 proofs/imp.frenet-rigid-motion.2.md
