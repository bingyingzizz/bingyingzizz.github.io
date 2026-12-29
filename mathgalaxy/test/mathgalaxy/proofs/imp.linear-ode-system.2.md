# 化为积分方程，用逐次积分构造解并估计两解之差
`imp.linear-ode-system` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `thm.evt` 最值定理 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `lem.linear-ode-system` 连续系数线性方程组的整体解

$$|P_j(s)|\le |X_0|\frac{L^j|s-s_0|^j}{j!}.$$
把 $|s-s_0|$ 换为 $J$ 的长度，所得上界由 `prop.exp-convergence` 可求和。由 `prop.weierstrass-m-test` 和 `thm.uniform-limit-continuous`，$X=\sum_{j\ge0}P_j$ 一致收敛且连续。因 $A$ 在 $J$ 上有界，左乘 $A$ 后仍一致收敛。用 `thm.uniform-limit-integral` 逐项积分得
$$X(s)=X_0+\int_{s_0}^s A(t)X(t)\,\mathrm dt.$$
由 `thm.ftc-riemann-part1` 得 $X'=AX$。端点处积分的单侧差商是连续被积函数在缩小区

> 续见 proofs/imp.linear-ode-system.3.md
