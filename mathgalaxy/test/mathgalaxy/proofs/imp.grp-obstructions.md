# 用两个换位和两个自同态分别检验泛性质
`imp.grp-obstructions` · 推出 · strong 边 · 根 `../`

`prop.grp-zero` 平凡群是群范畴的零对象 + `prop.forgetful-preserves-limits` 代数遗忘函子创建极限 + `def.additive-category` 加法范畴 + `def.cartesian-closed-category` 笛卡尔闭范畴 → `prop.grp-obstructions` 群范畴既非加法范畴也非笛卡尔闭范畴

**双积。** 由 `prop.forgetful-preserves-limits`，积按分量相乘。由 `prop.grp-zero`，零态射是常值于单位元的同态，因此双积所要求的两支嵌入只能是 $x\mapsto(x,1)$ 和 $y\mapsto(1,y)$。两支的像逐元交换。现在把两份 $C_2$ 的生成元分别送到 $S_3$ 中的 $(12)$ 和 $(23)$。这给出两个同态，但两个换位不交换，无法由积上的同一个同态诱导。所以该积不是双积，违反 `def.additive-category` 的要求。

> 续见 proofs/imp.grp-obstructions.2.md
