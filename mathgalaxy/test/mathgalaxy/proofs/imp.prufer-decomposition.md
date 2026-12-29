# 按分母的互素素幂因子拆分，并逐项消去
`imp.prufer-decomposition` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `thm.bezout` Bézout 恒等式 + `def.quotient-group` 商群 → `prop.prufer-decomposition` Prüfer 群分解

任取 $a/n+\mathbb Z$，$n>1$。令 $n=\prod_i p_i^{e_i}$ 为素因子分解，$m_i=n/p_i^{e_i}$。各 $m_i$ 的最大公因数为一，反复使用`thm.bezout`得到 $\sum_i b_i m_i=1$。于是 $a/n=\sum_i ab_i/p_i^{e_i}$，给出有限分解。分母为一的类为零。

若有限和 $\sum_i x_i=0$，其中 $x_i\in\mathbb Z[1/p_i]/\mathbb Z$ 且素数互异，为每项选 $e_i$ 使 $p_i^{e_i}x_i=0$。置 $m_i=\prod_{j\ne i}p_j^{e_j}$，乘 $m_i$ 后只剩 $m_ix_i=0$。因 $m_i$ 与 $p_i^{e_i}$ 互素，再用 Bézout 恒等式得 $x_i=0$，故分解唯一。
