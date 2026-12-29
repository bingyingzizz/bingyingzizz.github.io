# 将局部等距的曲率不变性与平坦模型结合
`imp.developable-flat` · 推出 · strong 边 · 根 `../`

`thm.theorema-egregium` 绝妙定理 + `thm.constant-gauss-curvature` 常 Gauss 曲率曲面 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 → `prop.developable-flat` 可展曲面的零曲率判据

若曲面可展，每个点附近都能局部等距地映到平面。平面的直角坐标中度量矩阵恒为单位矩阵，各一阶偏导数为零，由 `prop.levi-civita-christoffel-formula`，Christoffel 符号全为零。曲率张量的坐标分量由这些符号的一阶偏导数及两两乘积相减而得，也都为零，故 Gauss 曲率为零。由 `thm.theorema-egregium`，原曲面上每一点的曲率也为零。

反过来，若曲率恒为零，由 `thm.constant-gauss-curvature`，每个点都有等距于欧氏平面开集的邻域，正符合可展的定义。这里无需将所有邻域拼成同一张平面图。
