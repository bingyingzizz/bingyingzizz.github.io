# 从局部误差估计中抽取有限子覆盖
`imp.dini` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.pointwise-convergence` 逐点收敛 + `def.metric-continuity` 度量空间的连续 + `def.compact` 紧 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `thm.triangle` 三角不等式 → `thm.dini` Dini 定理

故 $\sup_y |f(y) - f_n(y)| \le 3\varepsilon$ 对一切 $n \ge N$ 成立，即 $f_n \rightrightarrows f$。∎

> 第 4 步用单调性把 $n = n_{x_j}$ 时的误差估计推广到一切 $n \ge N$。若无单调性，有限子覆盖只给出有限多个局部有效的指标，不能据此控制此后的全部误差。
