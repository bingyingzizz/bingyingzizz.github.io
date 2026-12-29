# 解径向方程并在法坐标中比较度量
`dep-cgc-geo` · 推出 · strong 边 · 根 `../`

`lem.normal-coord-euclidean` 法坐标的欧氏性 + `lem.gauss-lemma` Gauss 引理 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `thm.gauss-equation` Gauss 方程 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `thm.power-series-analytic` 幂级数的逐项运算 + `def.gauss-curvature` Gauss 曲率 → `thm.constant-gauss-curvature` 常 Gauss 曲率曲面

**极坐标与初值。** 在 $T_pS$ 中取标准正交基 $a_1,a_2$，令 $u(\theta)=a_1\cos\theta+a_2\sin\theta$。由 `lem.normal-coord-euclidean`，$\exp_p$ 在零向量附近为微分同胚。写 $q=\exp_p(\rho u(\theta))$。由 `lem.gauss-lemma`，径向坐标向量长为一且与角向坐标向量正交，故 $I=\mathrm d\rho^2+f^2\,\mathrm d\theta^2$，其中


> 续见 proofs/dep-cgc-geo.2.md
