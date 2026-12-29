# 从局部误差估计中抽取有限子覆盖
`imp.dini` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.pointwise-convergence` 逐点收敛 + `def.metric-continuity` 度量空间的连续 + `def.compact` 紧 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `thm.triangle` 三角不等式 → `thm.dini` Dini 定理

合并：$y \in U_x$ 时 $f(y) - f_{n_x}(y) < 3\varepsilon$。
3. $\{U_x\}_{x \in X}$ 是紧空间 $X$ 的开覆盖，取出有限子覆盖 $U_{x_1}, \ldots, U_{x_k}$，令 $N := \max\{n_{x_1}, \ldots, n_{x_k}\}$。
4. 对任意 $y \in X$，$y$ 落在某个 $U_{x_j}$ 里；由**单调性** $n \ge N \ge n_{x_j}$ 时 $f_{n}(y) \ge f_{n_{x_j}}(y)$，于是 $f(y) - f_n(y) \le f(y) - f_{n_{x_j}}(y) < 3\varepsilon$。

> 续见 proofs/imp.dini.4.md
