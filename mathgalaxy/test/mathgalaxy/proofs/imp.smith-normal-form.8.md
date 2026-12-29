# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

对 $\operatorname{diag}(d_1, \ldots, d_r, 0)$，非零的 $k$ 阶子式是 $d_{i_1} \cdots d_{i_k}$，由整除链都被 $d_1 \cdots d_k$ 整除且包含它，故 $I_k = (d_1 \cdots d_k)$（$k \le r$），$k > r$ 时 $I_k = 0$。当 $1\le k\le r$ 时，理想的生成元整除每个子式，又是这些子式的 $R$-线性组合，故被每个公因子整除。这就证明了最大公因子公式。

> 续见 proofs/imp.smith-normal-form.9.md
