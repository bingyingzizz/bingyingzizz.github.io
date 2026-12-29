# 对标架的单位正交关系求导
`imp.tu-frenet` · 推出 · strong 边 · 根 `../`

`def.frenet-frame` 曲率与挠率 + `prop.cross-product-laws` 叉积的运算律 + `thm.derivative-rules` 求导法则 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 → `thm.frenet-serret` Frenet–Serret 公式

由 `def.frenet-frame`，$T'=\kappa N$。因曲线为 $C^2$，$T$ 为 $C^1$，再由假设 $N\in C^1$ 和叉积的坐标公式得 $B=T\times N\in C^1$。由 `prop.cross-product-laws`，$(T,N,B)$ 逐点标准正交。以下对内积逐分量应用 `thm.derivative-rules`。

由 $\langle B,B\rangle=1$ 及 $\langle B,T\rangle=0$，
$$\langle B',B\rangle=0,\qquad\langle B',T\rangle=-\kappa\langle B,N\rangle=0.$$
由 `prop.orthonormal-coordinates`，$B'=\langle B',N\rangle N=-\tau N$，这也包括 $B'=0$ 的情形。

> 续见 proofs/imp.tu-frenet.2.md
