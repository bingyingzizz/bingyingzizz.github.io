# 从主理想整环的唯一分解到首一规范化
`imp.poly-ufd` · 推出 · strong 边 · 根 `../`

`thm.division-algorithm` 带余除法 + `prop.euclidean-pid` Euclid 整环是主理想整环 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `thm.poly-ufd` K[x] 是唯一分解整环

将各不可约因子除以自己的首项系数，每个相伴类中恰有一个首一代表。首一多项式的乘积仍首一，提出的全部常数同原来的单位相乘恰得 $f$ 的首项系数。这也确定了常数情形。

> 先由 Euclid 整环推出主理想整环，再由主理想整环的唯一分解性质和首一化得到多项式分解。
