# 在沿母线选取的正交单位基中计算形算子的行列式
`dep-dif-egregium` · 推出 · strong 边 · 根 `../`

`def.ruled-surface` 直纹面 + `def.weingarten-map` Weingarten 变换 + `prop.weingarten-self-adjoint` 形算子的自伴性 + `thm.gauss-equation` Gauss 方程 + `prop.developable-flat` 可展曲面的零曲率判据 → `thm.developable-iff-flat` 直纹曲面的可展判据

**计算法向的变化。** 由 $P=(a'+vb')\times b$ 得 $P_v=b'\times b$。对 $P=\lVert P\rVert\nu$ 沿 $v$ 求导，再取与 $e_2$ 的内积，得 $\langle\nu_v,e_2\rangle=0$。又 $\nu$ 长为一，故 $\nu_v$ 垂直于 $\nu$，只剩 $e_1$ 分量。因 $Q$ 与 $a'$ 相差 $b,b'$ 的线性组合，
$$\lVert P\rVert\langle\nu_v,e_1\rangle=\frac{\langle b'\times b,Q\rangle}{\lVert Q\rVert}=-\frac{D}{\lVert Q\rVert}.$$
所以
$$\nu_v=-\frac{D\lVert b\rVert}{\lVert P\rVert^2}e_1.$$
若 $D=0$，法向沿这段母线恒定，且各切平面都含这条母线，故它们

> 续见 proofs/dep-dif-egregium.3.md
