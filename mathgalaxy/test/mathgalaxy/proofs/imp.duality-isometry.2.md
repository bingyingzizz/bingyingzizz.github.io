# 共轭相位与逼近本性上确界的测试函数
`imp.duality-isometry` · 推出 · strong 边 · 根 `../`

`def.duality-map` 对偶配对 φ_g + `def.conjugate-exponents` 共轭指数 + `thm.holder` Hölder 不等式 + `def.essential-sup` 本性上确界与 L∞ + `prop.integral-abs-ineq` 积分绝对值不等式 + `def.semifinite-measure` 半有限测度 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `prop.duality-isometry` 对偶等距：范数相等

**若 $1<q<\infty$，** 取 $f=s|g|^{q-1}/\|g\|_q^{q-1}$。由 $p(q-1)=q$ 得
$$\|f\|_p^p=\frac{\int |g|^q\,d\mu}{\|g\|_q^q}=1,\qquad
\varphi_g(f)=\frac{\int |g|^q\,d\mu}{\|g\|_q^{q-1}}=\|g\|_q.$$

**若 $q=1$，** 则 $p=\infty$。直接取 $f=s$，有 $\|s\|_\infty\le1$ 且 $\varphi_g(s)=\|g\|_1$。

> 续见 proofs/imp.duality-isometry.3.md
