# 用 Rouché 定理比较多项式与最高次项
`imp.rouche-fundamental-algebra` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `prop.complex-triangle` 模长的三角不等式 + `prop.complex-field` 复数域与模的乘法性 + `prop.zero-isolated` 零点的孤立性与阶 + `prop.root-bound` 根的个数不超过次数 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 → `thm.fundamental-algebra` 代数基本定理

设 $p(z)=\sum_{k=0}^n a_kz^k$，其中 $n\ge1$、$a_n\ne0$。取 $R>1$ 使 $R|a_n|>\sum_{k<n}|a_k|$。两多项式均在整个复平面上全纯，特别是在包含该闭圆盘的开圆盘上全纯。在圆周 $|z|=R$ 上，由模长的三角不等式与模的乘法性，
$$|p(z)-a_nz^n|\le R^{n-1}\sum_{k<n}|a_k|<|a_nz^n|.$$
首项在圆内只有原点一个零点，依零点的阶的定义，其阶为 $n$。由 Rouché 定理，$p$ 在圆内的零点按重数计也恰有 $n$ 个。按

> 续见 proofs/imp.rouche-fundamental-algebra.2.md
