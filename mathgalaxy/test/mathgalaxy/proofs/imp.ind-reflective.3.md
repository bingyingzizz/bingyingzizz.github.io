# 将形式余极限在原范畴中取值
`imp.ind-reflective` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `prop.ind-composition` Ind-对象态射的复合 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.ind-reflective` C 是 Ind(C) 的反射子范畴

对任意 $X\in\mathcal C$，目标的指标范畴为 $\mathbf 1$，所以态射 $Y\to iX$ 正是 $\varprojlim_{j}\operatorname{Hom}_{\mathcal C}(Y_j,X)$ 的元素，即以 $X$ 为顶点的余锥 $(g_j)$。按复合公式，$i(v)\circ\eta_Y=(v\lambda_j)_j$。由 `def.limit` 中余极限的泛性质，恰有一个 $v:L_Y\to X$ 使 $v\lambda_j=g_j$（对一切 $j$）。因此
$$\operatorname{Hom}_{\mathcal C}(L_Y,X)\longrightarrow\operatorname{Hom}_{\operatorname{Ind}(\mathcal C)}(Y,iX),\qquad v\longmapsto i(v)\circ\eta_Y$$
是双射。

> 续见 proofs/imp.ind-reflective.4.md
