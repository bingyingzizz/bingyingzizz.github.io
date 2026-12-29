# 从一个根到完全分裂
`imp.algebraically-closed-criteria` · 推出 · strong 边 · 根 `../`

`thm.factor-theorem` 因式定理与根 + `thm.poly-ufd` K[x] 是唯一分解整环 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `prop.algebraically-closed-criteria` 代数闭域的多项式判据

**三推一。** 由多项式的唯一分解，每个非零多项式都能提出首项系数，余下部分是首一不可约因子的乘积。按第三条，每个这样的因子都形如 $x-a$。合并相同因子，唯一分解同时确定了每个根的重数。常数对应空积。

> 域 $K$ 代数闭，等价于每个非常数多项式在 $K$ 中有一个根，也等价于不可约多项式恰为一次多项式。此时每个非零多项式都能唯一写成 $c\prod_{j=1}^s(x-a_j)^{m_j}$，其中 $c\in K^\times$，各根 $a_j\in K$ 互异，重数 $m_j$ 为正整数。因子次序不计，非零常数对应空积。
