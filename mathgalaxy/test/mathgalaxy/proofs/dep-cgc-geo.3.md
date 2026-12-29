# 解径向方程并在法坐标中比较度量
`dep-cgc-geo` · 推出 · strong 边 · 根 `../`

`lem.normal-coord-euclidean` 法坐标的欧氏性 + `lem.gauss-lemma` Gauss 引理 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `thm.gauss-equation` Gauss 方程 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `thm.power-series-analytic` 幂级数的逐项运算 + `def.gauss-curvature` Gauss 曲率 → `thm.constant-gauss-curvature` 常 Gauss 曲率曲面

**径向方程。** 在 $\rho>0$ 的小扇区上 $f>0$。取 $e_1=\partial_\rho q$、$e_2=f^{-1}\partial_\theta q$，补上单位法向 $e_3=e_1\times e_2$。由 `lem.adapted-frame`，$\omega^3=0$，切向余标架为 $\omega^1=\mathrm d\rho$、$\omega^2=f\,\mathrm d\theta$。由 `thm.structure-equations` 的第一式与 

> 续见 proofs/dep-cgc-geo.4.md
