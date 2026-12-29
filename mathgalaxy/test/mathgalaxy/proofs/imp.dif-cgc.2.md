# 沿母线检验切平面并计算曲率
`imp.dif-cgc` · 推出 · strong 边 · 根 `../`

`def.ruled-surface` 直纹面 + `def.second-fundamental-form` 第二基本形式 + `def.first-fundamental-form` 第一基本形式 + `prop.surface-curvature-coordinates` 主曲率的坐标计算 + `prop.developable-flat` 可展曲面的零曲率判据 + `prop.surface-area-change` 曲面面积元的 Gram 公式与换卡律 → `thm.developable-iff-flat` 直纹曲面的可展判据

取单位法向 $\nu=P/\lVert P\rVert$。由于 $X_{vv}=0$ 且 $X_{uv}=b'$，由 `def.second-fundamental-form` 对法向正交关系微分得 $II(X_i,X_j)=\langle X_{ij},\nu\rangle$，故 $N=0$、$M=\langle b',\nu\rangle=D/\lVert P\rVert$。由 `prop.surface-area-change` 的 Gram 公式，第一基本形式满足 $EG-F^2=\lVert P\rVert^2$。代入 `prop.surface-curvature-coordinates`得到
$$K=\frac{LN-M^2}{EG-F^2}=-\frac{D^2}{\lVert P\rVert^4}.$$
所以 $D$ 恒为零恰好等价于 $K$ 恒为零。最后由 `prop.developable-flat`得到第四个

> 续见 proofs/imp.dif-cgc.3.md
