# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

递增顺序，至多改变一个符号。系数是 $P$ 中若干元素的乘积乘以符号，仍在 $R$ 内。因此所取的子式是 $A$ 的 $k$ 阶子式的 $R$-线性组合，故 $I_k(PA) \subseteq I_k(A)$。$P$ 可逆时反向包含同样成立；列变换同理。所以 $I_k$ 在相抵下不变。

> 续见 proofs/imp.smith-normal-form.8.md
