# 验证各幂理想两两互素，再应用中国剩余定理
`imp.poly-quotient-crt` · 推出 · strong 边 · 根 `../`

`thm.crt-rings` 中国剩余定理（环论形式） + `thm.poly-ufd` K[x] 是唯一分解整环 + `prop.polynomial-bezout` 多项式的 Bézout 等式 → `cor.poly-quotient-crt` 多项式商环的中国剩余分解

记 $I_i=(p_i^{m_i})$。

**两两互素。** 设 $i\ne j$，由 `prop.polynomial-bezout`，两个幂 $p_i^{m_i}$ 与 $p_j^{m_j}$ 的首一最大公因式 $d$ 生成 $I_i+I_j$。若 $\deg d\ge1$，$d$ 有不可约因子，由唯一分解（`thm.poly-ufd`），将这个因子首一化后，它既等于 $p_i$ 又等于 $p_j$，与 $p_i\ne p_j$ 矛盾。故 $d=1$，$I_i+I_j=F[x]$。

> 续见 proofs/imp.poly-quotient-crt.2.md
