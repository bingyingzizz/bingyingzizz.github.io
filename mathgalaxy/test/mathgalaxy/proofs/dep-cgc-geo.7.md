# 解径向方程并在法坐标中比较度量
`dep-cgc-geo` · 推出 · strong 边 · 根 `../`

`lem.normal-coord-euclidean` 法坐标的欧氏性 + `lem.gauss-lemma` Gauss 引理 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `thm.gauss-equation` Gauss 方程 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `thm.power-series-analytic` 幂级数的逐项运算 + `def.gauss-curvature` Gauss 曲率 → `thm.constant-gauss-curvature` 常 Gauss 曲率曲面

**模型与中心。** 平面取通常的极坐标。球面取余纬 $\sqrt K\,\rho$、经度 $\theta$，半径为 $1/\sqrt K$，纬圈半径正是 $S_K(\rho)$，子午线按弧长参数化且与纬圈正交。负曲率时令 $c=\sqrt{-K}$，取 $z=t\mathrm e^{i\theta}$，$t=\tanh(c\rho/2)$。由 $|\mathrm dz|^2=\mathrm dt^2+t^2\mathrm d\theta^2$、$2\mathrm dt=c(1-t^2)\mathrm d\rho$ 和 

> 续见 proofs/dep-cgc-geo.8.md
