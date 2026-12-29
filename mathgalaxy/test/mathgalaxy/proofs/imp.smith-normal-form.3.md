# 在相抵矩阵的首元所生成的主理想中取极大者，再由子式理想确定不变因子
`imp.smith-normal-form` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.determinant` 行列式 + `def.matrix-minor` 矩阵的子矩阵与子式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `thm.smith-normal-form` Smith 标准形

先证 $a$ 整除第一行。设 $b = B_{1j}$ 不被 $a$ 整除，取 $(a, b) = (d)$、$d = ua + vb$，则 $(d) \supset (a)$。把 $B$ 右乘在第 $1$、$j$ 两列上作用为 $\begin{pmatrix} u & -b/d \\ v & a/d \end{pmatrix}$ 的矩阵（行列式 $(ua+vb)/d = 1$，逆矩阵为 $\begin{pmatrix}a/d&b/d\\-v&u\end{pmatrix}$；两个新列都由旧列同时算出），$(1,1)$ 元素变为 $d$，与极大性矛盾。第一列同理（左乘）。于是可用初等

> 续见 proofs/imp.smith-normal-form.4.md
