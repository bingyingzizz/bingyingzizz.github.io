# 化为积分方程，用逐次积分构造解并估计两解之差
`imp.linear-ode-system` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `thm.evt` 最值定理 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `lem.linear-ode-system` 连续系数线性方程组的整体解

**紧子区间上的存在性。** 设 $J\subseteq I$ 是含 $s_0$ 的非退化紧区间。以 $|M|$ 记矩阵各项绝对值的最大值，则 $n$ 阶矩阵 $M$ 与 $n$ 行矩阵 $P$ 满足 $|MP|\le n|M||P|$。由 `thm.evt` 可取 $L>0$ 使 $J$ 上 $n|A|\le L$。令
$$P_0=X_0,\qquad P_{j+1}(s)=\int_{s_0}^s A(t)P_j(t)\,\mathrm dt.$$
归纳可知各项连续，由 `prop.integrable-examples` 可逐分量积分。在 $s_0$ 与 $s$ 之间对绝对值积分，归纳得


> 续见 proofs/imp.linear-ode-system.2.md
