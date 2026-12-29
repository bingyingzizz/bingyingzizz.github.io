# 用 Rouché 定理比较多项式与最高次项
`imp.rouche-fundamental-algebra` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `prop.complex-triangle` 模长的三角不等式 + `prop.complex-field` 复数域与模的乘法性 + `prop.zero-isolated` 零点的孤立性与阶 + `prop.root-bound` 根的个数不超过次数 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 → `thm.fundamental-algebra` 代数基本定理

整环根数定理的重数分解，在每个根处提出该一次因子的最大幂次后，剩余因子是在该点非零的多项式，因而全纯且在该处不为零。按零点的阶的唯一性，这个幂次就是解析零点阶，故解析重数与多项式重数一致。因此每个非常数复多项式都有复根。再用代数闭域的多项式判据即得其余结论。

> 要证每个非常数复多项式都有根。在充分大的圆上，首项控制其余项；Rouché 定理给出圆内零点的个数。
