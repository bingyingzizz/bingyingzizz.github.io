# 验证各幂理想两两互素，再应用中国剩余定理
`imp.poly-quotient-crt` · 推出 · strong 边 · 根 `../`

`thm.crt-rings` 中国剩余定理（环论形式） + `thm.poly-ufd` K[x] 是唯一分解整环 + `prop.polynomial-bezout` 多项式的 Bézout 等式 → `cor.poly-quotient-crt` 多项式商环的中国剩余分解

**计算理想的交。** $g=0$ 属于每个理想，也属于 $(f)$。对 $g\ne0$：$g\in\bigcap_iI_i$ 当且仅当每个 $p_i^{m_i}$ 整除 $g$；由唯一分解，这当且仅当 $\prod_ip_i^{m_i}$ 整除 $g$。因 $a$ 是单位，$\bigcap_iI_i=(f)$。

由 `thm.crt-rings`，题述映射给出环同构。∎

> 不同首一不可约因子的幂两两互素；中国剩余定理把模乘积的商环分解为模各幂的商环的直积。
