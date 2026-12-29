# 反常积分的定义 + Cauchy 准则 $\implies$ 比较判敛
`imp.improper-comparison` · 推出 · strong 边 · 根 `../`

`def.improper-integral` 反常积分 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 → `prop.improper-comparison` 反常积分的比较判敛

故收敛。任意充分大的实截点与更大的整数截点对应的积分之差小于半个误差，而后者距数列极限也小于半个误差，故实截点给出同一极限。有限右端点 $b$ 处同样先沿截点 $b-1/n$ 得到数列极限，再把实截点 $b-\varepsilon$ 与更靠近 $b$ 的 $b-1/n$ 比较。
2. **绝对收敛 $\implies$ 收敛**：若 $\int |f|$ 收敛，则对 $p < q$，

> 续见 proofs/imp.improper-comparison.4.md
