# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

令 $I_0=R$，则 $r$ 是 $0\le k\le\min(m,n)$ 中使 $I_k\ne0$ 的最大下标。若另一标准形给出因子 $d_i'$，则两套前 $k$ 项的乘积生成同一个非零主理想，故相差单位 $u_k$，即 $d_1'\cdots d_k'=u_k d_1\cdots d_k$。取 $u_0=1$，分别写出前 $k$ 项和前 $k-1$ 项的乘积关系并在整环中消去非零乘积，得到 $d_k'=u_k u_{k-1}^{-1}d_k$。

> 在所有相抵矩阵中，选取一个使其 $(1,1)$ 元生成的理想在这些理想中按包含关系极大的矩阵。主理想整环的 Noether 性保证可以这样选择。
