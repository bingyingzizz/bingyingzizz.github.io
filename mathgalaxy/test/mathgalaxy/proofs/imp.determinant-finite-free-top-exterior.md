# 计算顶外幂上的作用
`imp.determinant-finite-free-top-exterior` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `thm.exterior-power-finite-free-basis` 有限自由模外幂的基 + `def.module-hom` 模同态 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `prop.determinant-finite-free-top-exterior` 顶外幂给出的行列式

固定给定的 $n$ 元基 $e_1,\ldots,e_n$。由外幂的基定理，$L=\Lambda^nM$ 是以 $e=e_1\wedge\cdots\wedge e_n$ 为基的自由模。$L$ 的 $R$-线性自同态把 $e$ 送到 $ce$（$c\in R$ 唯一），因而在整个 $L$ 上等于乘以 $c$。所以 $c$ 是 $\Lambda^n\varphi$ 的内蕴量，与基的选取无关。

> 续见 proofs/imp.determinant-finite-free-top-exterior.2.md
