# 把辛配对组合成非零的最高次交错型
`imp.symplectic-determinant` · 推出 · strong 边 · 根 `../`

`prop.symplectic-group` 辛矩阵与辛基的变换 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.alternating-sign` 交错性与置换变号 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `prop.symplectic-determinant` 辛矩阵的行列式为一

零维时空行列式为一。其余情形对 $2n$ 个位置的每种无序配对 $M$，把各对依次写成 $(i_1,j_1),\ldots,(i_n,j_n)$。设 $\sigma_M$ 的值依次是这串下标，令
$$F(v_1,\ldots,v_{2n})=\sum_M\operatorname{sgn}(\sigma_M)\prod_{r=1}^n\omega(v_{i_r},v_{j_r}).$$
交换两对相当于偶置换。交换一对内部的次序时，置换的符号与辛配对同时变号。故每项与写法无关，每个位置只出现一次，故 $F$ 多重线性。

若两个输入相同，把它们配在一起的项为零。其余配对交换这两个位置后两两成对，乘积相同而符号相反，和为零。这直接证明交错性，特征为二时仍有效。

> 续见 proofs/imp.symplectic-determinant.2.md
