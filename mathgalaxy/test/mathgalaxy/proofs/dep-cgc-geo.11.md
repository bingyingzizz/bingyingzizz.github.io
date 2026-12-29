# 解径向方程并在法坐标中比较度量
`dep-cgc-geo` · 推出 · strong 边 · 根 `../`

`lem.normal-coord-euclidean` 法坐标的欧氏性 + `lem.gauss-lemma` Gauss 引理 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `thm.gauss-equation` Gauss 方程 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `thm.power-series-analytic` 幂级数的逐项运算 + `def.gauss-curvature` Gauss 曲率 → `thm.constant-gauss-curvature` 常 Gauss 曲率曲面

还可直接核验圆盘的曲率。在极坐标中令 $F=S_K(\rho)$。按 `prop.levi-civita-christoffel-formula`，仅可能非零的系数是 $\Gamma^\rho_{\theta\theta}=-FF'$、$\Gamma^\theta_{\rho\theta}=\Gamma^\theta_{\theta\rho}=F'/F$。由 `def.curvature-tensor`，$R^\rho_{\rho\theta\theta}=-(FF')'+(F')^2=-FF''$。除以度量行列式 $F^2$ 得 

> 续见 proofs/dep-cgc-geo.12.md
