# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

**唯一性。** 记 $I_k(A)$ 为 $A$ 的全部 $k$ 阶子式生成的理想。行列式的置换展开中每项恰取每行每列一个元素，故在含幺交换环上直接对各行各列分别线性；若两行（或两列）相同，按交换相应指标的换位配对，乘积相同而符号相反，故为零。将 $PA$ 的每一行写成 $A$ 各行的线性组合，按行展开任一 $k$ 阶子式。选到重复行的项为零，其余各项将行号排成

> 续见 proofs/imp.smith-normal-form.7.md
