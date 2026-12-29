# 常值延拓与测度的密度，反向用积分绝对连续性
`imp.ftc` · 推出 · strong 边 · 根 `../`

`lem.ac-subset-bv` 绝对连续蕴含有界变差 + `prop.bv-extension` 有界变差函数的限制与常值延拓 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.ac-iff-measure-ac` 函数绝对连续 ⟺ 测度绝对连续 + `prop.nbv-derivative` 规范有界变差函数的导数与测度的关系 + `cor.ac-integral-continuity` 积分的绝对连续性 → `thm.ftc-lebesgue` 微积分基本定理（Lebesgue 版）

**(a) 推出 (c)**。将 $F-F(a)$ 在两端以端点值常数延拓为 $H$。任意有限不交区间族截到 $[a,b]$ 后总长不增，非退化的部分仍有不交的内部，增量不变，故 $H$ 绝对连续。由紧区间上的变差引理及有界变差函数的限制与常值延拓命题，$H$ 有界变差。它连续且在负无穷处的极限为零，故 $H\in NBV$。由 `prop.ac-iff-measure-ac`， $\mu_H\ll m$，由归一化有界变差函数的导数命题，

> 续见 proofs/imp.ftc.3.md
