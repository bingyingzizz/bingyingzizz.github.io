# 笛卡尔闭范畴　`def.cartesian-closed-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.cartesian-closed-category)　·　第 1 页 [nodes/def.cartesian-closed-category.md](./def.cartesian-closed-category.md)

## 陈述（续）
范畴 $\mathcal C$ 称为**笛卡尔闭**，若它有有限积（终对象与二元积），且对每个 $X$，函子 $(-)\times X:\mathcal C\to\mathcal C$ 有右伴随 $(-)^X$。

等价地，$\mathcal C$ 有有限积，且任意两个对象 $X,Y$ 都有指数对象 $Y^X$，即存在求值态射 $\mathrm{ev}:Y^X\times X\to Y$，使
$$\operatorname{Hom}_{\mathcal C}(Z,Y^X)\longrightarrow\operatorname{Hom}_{\mathcal C}(Z\times X,Y),\qquad h\longmapsto\mathrm{ev}\circ(h\times1_X)$$
对每个对象 $Z$ 都是双射。它的逆映射称为**柯里化**。两种说法的等价见 `prop.exponential-adjunction`。

> 续见 [nodes/def.cartesian-closed-category.3.md](./def.cartesian-closed-category.3.md)
