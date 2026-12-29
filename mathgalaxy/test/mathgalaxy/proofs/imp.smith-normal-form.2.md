# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

**存在性。** 对行数与列数的较小者归纳。若 $A=0$，取两侧变换分别为恒等矩阵 $I_m,I_n$ 即可。否则在与 $A$ 相抵的矩阵中取 $B$，使 $(1,1)$ 元素 $a$ 生成的理想 $(a)$ 在所有这类理想中按包含关系极大（PID 中理想升链稳定：链的并是主理想，生成元落在某一项）。因 $A \ne 0$，可通过交换行、列把一个非零元移到左上角，故极大性保证 $a \ne 0$。

> 续见 proofs/imp.smith-normal-form.3.md
