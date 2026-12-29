# 计算顶外幂上的作用
`imp.determinant-finite-free-top-exterior` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `thm.exterior-power-finite-free-basis` 有限自由模外幂的基 + `def.module-hom` 模同态 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `prop.determinant-finite-free-top-exterior` 顶外幂给出的行列式

在任意一组基下写 $\varphi(e_j)=\sum_ia_{ij}e_i$，并展开 $\varphi(e_1)\wedge\cdots\wedge\varphi(e_n)$。含重复指标的项消失。一个置换贡献它的符号乘以 $e$，系数为相应矩阵元之积。该系数为
$$\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_ja_{\sigma(j),j},$$
这就是 Leibniz 公式（把 $\sigma$ 换成它的逆）。$n=0$ 时取空积 $1$ 且 $\Lambda^0\varphi=\operatorname{id}_R$。

由外幂的函子性，$\Lambda^n(\psi\circ\varphi)=\Lambda^n\psi\circ\Lambda^n\varphi$，所以复合的标量是两个标量之积。 ∎
