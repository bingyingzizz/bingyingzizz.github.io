# 解径向方程并在法坐标中比较度量
`dep-cgc-geo` · 推出 · strong 边 · 根 `../`

`lem.normal-coord-euclidean` 法坐标的欧氏性 + `lem.gauss-lemma` Gauss 引理 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `thm.gauss-equation` Gauss 方程 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `thm.power-series-analytic` 幂级数的逐项运算 + `def.gauss-curvature` Gauss 曲率 → `thm.constant-gauss-curvature` 常 Gauss 曲率曲面

$\omega^1_{\ 2}=-f_\rho\,\mathrm d\theta$。再用 `thm.gauss-equation` 得
$$-f_{\rho\rho}\,\mathrm d\rho\wedge\mathrm d\theta=\mathrm d\omega^1_{\ 2}=K f\,\mathrm d\rho\wedge\mathrm d\theta.$$
固定 $\theta$，所列 $S_K$ 满足 $f_{\rho\rho}+Kf=0$ 和上述初值。为看出唯一性，令 $h=f-S_K$，取复数 

> 续见 proofs/dep-cgc-geo.6.md
