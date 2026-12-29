# 用高斯核平滑延拓函数，再用多项式逼近核
`imp.weierstrass-polynomial-approximation-2` · 推出 · strong 边 · 根 `../`

`thm.gaussian-kernels-good` Gauss 核是好核 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.integration-substitution` 换元积分 + `def.exp-function` 指数函数 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.binomial` 二项式定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.weierstrass-polynomial-approximation` Weierstrass 多项式逼近定理

∎

> 先用高斯核卷积得到光滑的一致逼近，再截断指数级数，把核换成多项式。两条证明都用到紧区间上连续函数的有界性与一致连续性。高斯法借高斯尾积分控制远处贡献，再逼近核；Bernstein 法用二阶矩估计远处权重，直接构造多项式。高斯路线改写自 E. M. Stein 与 R. Shakarchi，Fourier Analysis: An Introduction（Princeton University Press，2003），第 5 章 §1.8，定理 1.13，第 144–145 页。
