# 取符号同态的核
`imp.alternating-index` · 推出 · strong 边 · 根 `../`

`prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 + `prop.symmetric-group-order` 对称群的阶 + `thm.lagrange` Lagrange 定理 → `prop.alternating-index` 交错群的正规性与指数

由置换符号的乘法性，$A_n$ 是符号同态的核。群同态的核是正规子群，故 $A_n$ 在 $S_n$ 中正规。若 $n\ge2$，换位 $(1\,2)$ 的符号为 $-1$，而单位元的符号为 $1$，所以同态满射。群的第一同构定理给出商群同构。再由对称群的阶和 Lagrange 定理得 $2|A_n|=n!$。

> $A_n$ 是 $S_n$ 的正规子群。若 $n\ge2$，则 $S_n/A_n\cong\{1,-1\}$，从而 $[S_n:A_n]=2$，$|A_n|=n!/2$。
