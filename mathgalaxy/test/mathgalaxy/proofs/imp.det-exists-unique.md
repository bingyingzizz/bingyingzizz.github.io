# 从基展开推出 Leibniz 公式，再逐项验证
`imp.det-exists-unique` · 推出 · strong 边 · 根 `../`

`prop.alternating-sign` 交错性与置换变号 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.basis-unique-expansion` 基的唯一表示判据 + `def.determinant` 行列式 → `thm.det-exists-unique` 行列式的存在唯一性

固定有序基 $(e_1,\ldots,e_n)$。当 $n=0$ 时规范化已经给出唯一的值。设 $n>0$，记 $v_j=\sum_i a_{ij}e_i$。若 $D$ 满足条件，多重线性展开后含有重复基向量的项全为零。其余各项的下标组成置换，由交错性与置换变号及规范化，
$$D(v_1,\ldots,v_n)=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_{j=1}^n a_{\sigma(j),j}.$$
令 $i=\sigma(j)$，则乘积改写为 $\prod_i a_{i,\sigma^{-1}(i)}$。由 `prop.permutation-sign`，$\operatorname{sgn}(\sigma^{-1})=\operatorname{sgn}(\sigma)$，且取逆置换给出 $S_n$ 的双射，故上式正是行列式定义中的置换求和式。这就证明了唯一性。

> 续见 proofs/imp.det-exists-unique.2.md
