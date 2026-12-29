# 用高斯核平滑延拓函数，再用多项式逼近核
`imp.weierstrass-polynomial-approximation-2` · 推出 · strong 边 · 根 `../`

`thm.gaussian-kernels-good` Gauss 核是好核 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.integration-substitution` 换元积分 + `def.exp-function` 指数函数 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.binomial` 二项式定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.weierstrass-polynomial-approximation` Weierstrass 多项式逼近定理

$$|F_d(x)-g(x)|\le\varepsilon/4+2\sup|g|\int_{|u|\ge\delta}K_d(u)\,\mathrm{d}u.$$

> 续见 proofs/imp.weierstrass-polynomial-approximation-2.273.md
