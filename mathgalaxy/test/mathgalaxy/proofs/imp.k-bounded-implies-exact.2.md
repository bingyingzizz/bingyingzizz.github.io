# 修正近似原像后求和
`imp.k-bounded-implies-exact` · 推出 · strong 边 · 根 `../`

`def.k-bounded-exact` K-有界正合 + `def.banach-ab-group` Banach 阿贝尔群 + `thm.geometric-series` 几何级数 + `def.dependent-choice` 依赖选择原理 → `prop.k-bounded-implies-exact` 相邻两条 K-有界 推出 正合

现在令 $s_{1} = s$。取 $\delta_{k} = 2^{-k}$，由 `def.dependent-choice` 递归地对闭上链 $s_{k}$ 取 $u_{k}$ 使 $\|s_{k} - d u_{k}\| \le \delta_{k}$、$\|u_{k}\| \le K(\|s_{k}\| + \delta_{k}) + \delta_{k}$，再令 $s_{k+1} = s_{k} - d u_{k}$，它仍闭，因为微分的平方为零。由 $\|s_{k}\| \le \delta_{k-1}$（$k \ge 2$），$\sum \|u_{k}\|$ 由几何级数比较收敛。每个有限尾和的范数均不超过其各项范数之和，故部分和列为 Cauchy 列。$M^{n-1}$ 完备，故 $u = \sum u_{k}$ 存在；有界微分 $d$ 连续且 $M^{n}$ 分离，故 $d u = \lim_{N} \sum_{k \le N} d u_{k} = \lim_{N}(s - s_{N+1}) = s$。$\blacksquare$
