# 把极坐标度量代入 Levi-Civita 联络公式
`imp.polar-christoffel-computation` · 推出 · strong 边 · 根 `../`

`prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 → `ex.polar-christoffel` 极坐标的 Christoffel 符号

所用联络为该黎曼度量的 Levi-Civita 联络。在 $r>0$ 的局部坐标中，度量矩阵为 $\operatorname{diag}(1,r^2)$，逆矩阵为 $\operatorname{diag}(1,r^{-2})$。代入 `prop.levi-civita-christoffel-formula` 时，只有 $\partial_r g_{\varphi\varphi}=2r$ 非零，故 $\Gamma^r_{\varphi\varphi}=-r$，而两个混合项均为 $r^{-2}(2r)/2=1/r$。

其他度量分量均为常数或恒零，且唯一非零导数是所列的径向导数。代入公式，除 $\Gamma^r_{\varphi\varphi}$、$\Gamma^\varphi_{r\varphi}$、$\Gamma^\varphi_{\varphi r}$ 外，其余各系数均为零。
