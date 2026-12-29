# 共轭相位与逼近本性上确界的测试函数
`imp.duality-isometry` · 推出 · strong 边 · 根 `../`

`def.duality-map` 对偶配对 φ_g + `def.conjugate-exponents` 共轭指数 + `thm.holder` Hölder 不等式 + `def.essential-sup` 本性上确界与 L∞ + `prop.integral-abs-ineq` 积分绝对值不等式 + `def.semifinite-measure` 半有限测度 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `prop.duality-isometry` 对偶等距：范数相等

**若 $q=\infty$，** 则 $p=1$。给定 $0<\varepsilon<\|g\|_\infty$，集合 $\{|g|>\|g\|_\infty-\varepsilon\}$ 有正测度。由半有限性可在其中取 $0<\mu(B)<\infty$ 的可测子集 $B$。取 $f=s\mathbf1_B/\mu(B)$，有 $\|f\|_1=1$ 且
$$\varphi_g(f)=\frac1{\mu(B)}\int_B |g|\,d\mu\ge\|g\|_\infty-\varepsilon.$$
令 $\varepsilon$ 下降到零即可。
