# 保度量 $+$ 无挠 $\implies$ 曲率张量的四条对称性
`imp.tu-curvature-symmetries` · 推出 · strong 边 · 根 `../`

`def.curvature-tensor` Riemann 曲率张量 + `def.affine-connection` 仿射联络 → `prop.curvature-tensor-symmetries` 曲率张量的对称性

(4) **第一比安基**（用无挠）。因 $R$ 是张量，只需对两两对易的向量场（如坐标场）$X,Y,Z$ 验证，此时 $[X,Y]=[Y,Z]=[Z,X]=0$，$R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ$。无挠给 $\nabla_YZ=\nabla_ZY$、$\nabla_XZ=\nabla_ZX$ 等。于是
$$\sum_{\mathrm{cyc}}R(X,Y)Z=\sum_{\mathrm{cyc}}\nabla_X\nabla_YZ-\sum_{\mathrm{cyc}}\nabla_Y\nabla_XZ.$$
把第二个和里的 $\nabla_XZ$ 换成 $\nabla_ZX$：$\sum_{\mathrm{cyc}}\nabla_Y\nabla_ZX=\nabla_Y\nabla_ZX+\nabla_Z\nabla_XY+\nabla_X\nabla_YZ$，恰是第一个和的三项。故差为 $0$：$R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0$。

> 续见 proofs/imp.tu-curvature-symmetries.5.md
