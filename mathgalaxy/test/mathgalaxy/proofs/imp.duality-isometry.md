# 共轭相位与逼近本性上确界的测试函数
`imp.duality-isometry` · 推出 · strong 边 · 根 `../`

`def.duality-map` 对偶配对 φ_g + `def.conjugate-exponents` 共轭指数 + `thm.holder` Hölder 不等式 + `def.essential-sup` 本性上确界与 L∞ + `prop.integral-abs-ineq` 积分绝对值不等式 + `def.semifinite-measure` 半有限测度 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `prop.duality-isometry` 对偶等距：范数相等

若 $1<q<\infty$，由 `thm.holder` 有 $\int |fg|\,d\mu\le\|f\|_p\|g\|_q$。若 $q=1$，由 `prop.essential-bound` 几乎处处 $|fg|\le\|f\|_\infty|g|$；若 $q=\infty$，则同理 $|fg|\le\|g\|_\infty|f|$。积分得到同一估计。由 $\left|\int fg\,d\mu\right|\le\int|fg|\,d\mu$ 得 $\|\varphi_g\|\le\|g\|_q$。若 $\|g\|_q=0$，等式已成立。以下设 $\|g\|_q>0$。令 $s=\overline{g}/|g|$ 于 $g\ne0$ 处，在其余点令 $s=0$，则 $sg=|g|$。

> 续见 proofs/imp.duality-isometry.2.md
