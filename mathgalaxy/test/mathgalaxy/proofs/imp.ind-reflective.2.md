# 将形式余极限在原范畴中取值
`imp.ind-reflective` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `prop.ind-composition` Ind-对象态射的复合 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.ind-reflective` C 是 Ind(C) 的反射子范畴

**到子范畴的泛箭头。** 设 $Y=\text{“}\varinjlim_{j\in J}Y_j\text{”}$。由假设，$Y_j$ 组成的小滤过图在 $\mathcal C$ 中有余极限 $L_Y$，记结构态射为 $\lambda_j:Y_j\to L_Y$。它们与图中的箭头相容，因而给出 Ind 范畴中的态射 $\eta_Y=(\lambda_j)_j:Y\to i(L_Y)$。

> 续见 proofs/imp.ind-reflective.3.md
