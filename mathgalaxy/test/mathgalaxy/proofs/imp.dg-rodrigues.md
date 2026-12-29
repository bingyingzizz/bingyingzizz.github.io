# 用单位切圆上的方向导数判定主方向
`imp.dg-rodrigues` · 推出 · strong 边 · 根 `../`

`prop.weingarten-self-adjoint` 形算子的自伴性 + `def.weingarten-map` Weingarten 变换 + `def.principal-curvature` 主曲率 + `def.normal-curvature` 法曲率 → `thm.rodrigues` Rodrigues 定理

记 $X=\mathrm dr_p(v)\ne0$，$x=X/\|X\|$。若 $W(X)=\lambda X$，则 $k=\langle Wx,x\rangle=\lambda$。由 $W(\mathrm dr_p(v))=-\mathrm dn_p(v)$，条件 (1) 与 (2) 等价。

取任意垂直于 $x$ 的单位切向量 $y$。在切平面的单位圆上令 $x(t)=x\cos t+y\sin t$。形算子自伴，故
$$\left.\frac{\mathrm d}{\mathrm dt}\right|_{t=0}
\langle Wx(t),x(t)\rangle=2\langle Wx,y\rangle.$$
法曲率只依赖方向。它在 $v$ 的方向取驻值，当且仅当 $Wx$ 没有垂直于 $x$ 的分量，即 $Wx=\langle Wx,x\rangle x=kx$。这正是 (2)。
