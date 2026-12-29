# 经张量幂商的泛性质
`imp.exterior-module-universal-and-operations` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `def.tensor-module` 张量积 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.quotient-module-universal` 商模的泛性质 + `def.module-hom` 模同态 → `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算

交错映射 $(v_1,\ldots,v_k)\mapsto f(v_1)\wedge\cdots\wedge f(v_k)$ 给出诱导映射 $\Lambda^kf$。在纯楔积上验证即得恒等律与复合律。

对正的 $a,b$，拼接给出从两个张量幂到 $\Lambda^{a+b}M$ 的 $R$-双线性映射（在每一块中使用张量积的泛性质；另一块中的线性由唯一性和纯张量的生成性得到）。$J_a$ 的生成元与任意纯张量拼接后含有重复因子，所以像为零，$J_b$ 同理。由生成性与双线性，该映射在第一个变量上消去 $J_a$、在第二个变量上消去 $J_b$，因而下降到两个商上，与代表元无关。

> 续见 proofs/imp.exterior-module-universal-and-operations.4.md
