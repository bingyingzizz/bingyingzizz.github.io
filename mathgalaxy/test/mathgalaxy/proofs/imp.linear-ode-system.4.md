# 化为积分方程，用逐次积分构造解并估计两解之差
`imp.linear-ode-system` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `thm.evt` 最值定理 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `lem.linear-ode-system` 连续系数线性方程组的整体解

**紧子区间上的唯一性。** 任一 $C^1$ 解由 `thm.ftc-riemann-part2` 满足上述积分方程。两解之差 $D$ 因而满足 $D(s)=\int_{s_0}^sA(t)D(t)\,\mathrm dt$，反复代入得
$$|D(s)|\le\max_J|D|\,\frac{L^j|s-s_0|^j}{j!}.$$
右端是收敛级数的通项的常数倍，令 $j\to\infty$ 得 $D=0$。

> 续见 proofs/imp.linear-ode-system.5.md
