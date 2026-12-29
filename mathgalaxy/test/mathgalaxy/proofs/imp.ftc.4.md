# 常值延拓与测度的密度，反向用积分绝对连续性
`imp.ftc` · 推出 · strong 边 · 根 `../`

`lem.ac-subset-bv` 绝对连续蕴含有界变差 + `prop.bv-extension` 有界变差函数的限制与常值延拓 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.ac-iff-measure-ac` 函数绝对连续 ⟺ 测度绝对连续 + `prop.nbv-derivative` 规范有界变差函数的导数与测度的关系 + `cor.ac-integral-continuity` 积分的绝对连续性 → `thm.ftc-lebesgue` 微积分基本定理（Lebesgue 版）

**(c) 推出 (b)**。取 $f=F'$，在导数不存在处取零。

**(b) 推出 (a)**。给定 $\varepsilon>0$，对 $|f|$ 应用积分的绝对连续性得到 $\delta$。任取不交区间族，总长度小于 $\delta$ 时，其并 $E$ 满足 $\sum_j|F(b_j)-F(a_j)|\le\int_E|f|<\varepsilon$。

> 绝对连续性保证函数增量可以由导数的积分恢复。
