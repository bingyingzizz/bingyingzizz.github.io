# 对弧长换参逐次求导，再计算混合积
`imp.tu-parameter-formulas` · 推出 · strong 边 · 根 `../`

`prop.unit-speed-parametrization` 单位速参数的存在与唯一性 + `thm.derivative-rules` 求导法则 + `def.frenet-frame` 曲率与挠率 + `thm.frenet-serret` Frenet–Serret 公式 + `prop.cross-product-laws` 叉积的运算律 → `prop.frenet-parameter-formulas` 任意参数下的曲率与挠率

设 $\gamma\in C^k$，$k=2,3$。由 `prop.unit-speed-parametrization` 取递增弧长参数 $s$ 及其反函数 $h$，单位速曲线 $\alpha=\gamma\circ h$ 也为 $C^k$。令 $v=\dot s=\lVert\dot\gamma\rVert>0$，则 $v\in C^{k-1}$。

撇号表示对 $s$ 求导。对 $\gamma=\alpha\circ s$ 用 `thm.derivative-rules` 得
$$\dot\gamma=vT,\qquad\ddot\gamma=\dot vT+v^2T',\qquad\dot\gamma\times\ddot\gamma=v^3T\times T'.$$
因 $T'\perp T$ 且 $\lVert T\rVert=1$，由 `prop.cross-product-laws` 得 $\lVert T\times T'\rVert=\lVert T'\rVert=\kappa$。取模即得曲率公式，包括 $T'=0$ 的情形。

> 续见 proofs/imp.tu-parameter-formulas.2.md
