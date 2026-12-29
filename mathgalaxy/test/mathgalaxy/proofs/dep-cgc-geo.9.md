# 解径向方程并在法坐标中比较度量
`dep-cgc-geo` · 推出 · strong 边 · 根 `../`

`lem.normal-coord-euclidean` 法坐标的欧氏性 + `lem.gauss-lemma` Gauss 引理 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `thm.gauss-equation` Gauss 方程 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `thm.power-series-analytic` 幂级数的逐项运算 + `def.gauss-curvature` Gauss 曲率 → `thm.constant-gauss-curvature` 常 Gauss 曲率曲面

把曲面和模型按相同的 $(\rho,\theta)$ 对应起来，在删去中心的整个小法坐标圆盘上度量相同（各角坐标扇区相容，因为使用同一个初始方向）。此对应在中心也光滑可逆。在法坐标 $(\rho\cos\theta,\rho\sin\theta)$ 中，球面模型的前两坐标和圆盘坐标分别将该向量乘以 $S_K(\rho)/\rho$ 和 $\tanh(c\rho/2)/\rho$。由幂级数，二者

> 续见 proofs/dep-cgc-geo.10.md
