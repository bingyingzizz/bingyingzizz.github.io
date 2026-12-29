# 验证切向投影联络的公理，并由差张量证明唯一性
`imp.tu-surface-connection` · 推出 · strong 边 · 根 `../`

`prop.surface-induced-metric` 浸入曲面的诱导度量 + `def.affine-connection` 仿射联络 + `def.connection-form` 联络形式 + `def.lie-bracket` Lie 括号 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `prop.surface-induced-connection` 曲面的切向投影联络

在任一光滑参数片上，对两个坐标切向量作 Gram–Schmidt 正交化得局部光滑正交标架 $e_1,e_2$。投影 $P(v)=\sum_{i=1}^2\langle v,e_i\rangle e_i$ 光滑，且由切平面唯一确定。因此 $P(\mathrm dY(X))$ 定义全局光滑切向量场。它对 $X$ 光滑函数线性、对 $Y$ 实线性。由 $P(Y)=Y$，
$$P(\mathrm d(fY)(X))=(Xf)Y+fP(\mathrm dY(X)),$$
所以得到仿射联络。

> 续见 proofs/imp.tu-surface-connection.2.md
