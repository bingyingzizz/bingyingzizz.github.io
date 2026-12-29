# 验证固定一点的元素对乘逆元封闭
`imp.stabilizer-subgroup` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `prop.subgroup-test` 子群判据 + `def.stabilizer` 稳定子 → `prop.stabilizer-subgroup` 稳定子是子群

由群作用公理和稳定子的定义，$e\cdot x=x$ 知 $G_x$ 非空。若 $g,h\in G_x$，则 $h^{-1}\cdot x=h^{-1}\cdot(h\cdot x)=x$，故 $(gh^{-1})\cdot x=g\cdot x=x$。由子群判据即得结论。

> 设群 $G$ 作用于集合 $X$。对任意 $x\in X$，都有 $G_x\le G$。
