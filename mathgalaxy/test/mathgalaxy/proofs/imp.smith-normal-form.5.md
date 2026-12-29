# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

若余下的子块中有元素 $c$ 不被 $a$ 整除，把它所在的行加到第一行：$(1,1)$ 仍是 $a$（该行首元素已是 $0$），而第一行出现 $c$，按上一段可使 $(a)$ 增大，矛盾。故 $a$ 整除整个子块。对子块用归纳假设（它的相抵变换保持元素都被 $a$ 整除），得 $\operatorname{diag}(a, d_2, \ldots, d_r, 0)$ 与 $a \mid d_2 \mid \cdots$。

> 续见 proofs/imp.smith-normal-form.6.md
