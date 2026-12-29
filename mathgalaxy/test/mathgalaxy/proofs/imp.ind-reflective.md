# 将形式余极限在原范畴中取值
`imp.ind-reflective` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `prop.ind-composition` Ind-对象态射的复合 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.ind-reflective` C 是 Ind(C) 的反射子范畴

**嵌入。** 令 $i:\mathcal C\to\operatorname{Ind}(\mathcal C)$ 把 $X$ 送到以终范畴 $\mathbf 1$ 为指标的图。两个指标范畴都是 $\mathbf 1$ 时，`def.ind-object` 的公式给出
$$\operatorname{Hom}_{\operatorname{Ind}(\mathcal C)}(iX,iX')=\operatorname{Hom}_{\mathcal C}(X,X').$$
由 `prop.ind-composition`，Ind 范畴中的复合与恒等就是 $\mathcal C$ 中的复合与恒等。故 $i$ 是全忠实函子，它在对象上单射，把 $\mathcal C$ 等同于一个满子范畴。

> 续见 proofs/imp.ind-reflective.2.md
