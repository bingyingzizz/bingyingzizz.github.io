# 用两个换位和两个自同态分别检验泛性质
`imp.grp-obstructions` · 推出 · strong 边 · 根 `../`

`prop.grp-zero` 平凡群是群范畴的零对象 + `prop.forgetful-preserves-limits` 代数遗忘函子创建极限 + `def.additive-category` 加法范畴 + `def.cartesian-closed-category` 笛卡尔闭范畴 → `prop.grp-obstructions` 群范畴既非加法范畴也非笛卡尔闭范畴

**指数对象。** 若所述指数对象 $E$ 存在，由 `def.cartesian-closed-category` 中的伴随关系，
$$\operatorname{Hom}(1,E)\cong\operatorname{Hom}(1\times C_2,C_2).$$
左边只有一个元素。右边至少有投影与平凡同态两个元素，矛盾。所以群范畴不是笛卡尔闭范畴。
