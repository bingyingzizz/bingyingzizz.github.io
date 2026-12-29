# 对标架的单位正交关系求导
`imp.tu-frenet` · 推出 · strong 边 · 根 `../`

`def.frenet-frame` 曲率与挠率 + `prop.cross-product-laws` 叉积的运算律 + `thm.derivative-rules` 求导法则 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 → `thm.frenet-serret` Frenet–Serret 公式

同理，$\langle N',N\rangle=0$，而
$$\langle N',T\rangle=-\langle N,T'\rangle=-\kappa,\qquad\langle N',B\rangle=-\langle N,B'\rangle=\tau.$$
按标准正交基展开得 $N'=-\kappa T+\tau B$，三式逐行排列即为所述矩阵方程。
