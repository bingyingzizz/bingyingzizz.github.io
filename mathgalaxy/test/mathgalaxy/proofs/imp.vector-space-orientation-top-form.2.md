# 变基公式与顶次交错型的正倍类
`imp.vector-space-orientation-top-form` · 推出 · strong 边 · 根 `../`

`def.vector-space-orientation` 向量空间的定向 + `thm.det-multiplicative` 行列式的乘性 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-exists-unique` 行列式的存在唯一性 → `prop.vector-space-orientation-top-form` 顶次余向量与定向

固定基 $e$，由 `thm.det-exists-unique` 得到在 $e$ 上取值为 $1$ 的行列式型。对任意交错顶次型，把 $u_j=\sum_i e_i a_{ij}$ 逐项代入，含有重复指标的项消失，余项按排列符号求和，得到
$$\omega(u_1,\ldots,u_n)=\det(a_{ij})\,\omega(e_1,\ldots,e_n).$$
故非零型在任一基上都不为零，取正值的基恰为一类。每个定向都由在其正向基上归一化的行列式型实现。同一正向基上的两个正值之比为正，变基公式表明两型在所有向量组上都相差该正倍数。反之，乘正数不改变在任何基上的符号，取负交换两类。
