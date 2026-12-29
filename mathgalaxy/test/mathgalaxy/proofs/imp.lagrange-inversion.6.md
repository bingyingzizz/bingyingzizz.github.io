# Lagrange 反演的证明（形式 Laurent 级数与万有系数）
`imp.lagrange-inversion` · 推出 · strong 边 · 根 `../`

`prop.formal-series-laws` 形式幂级数的运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.ring-unitization` 非含幺环的单位化 + `thm.induction` 归纳原理与递推定义 → `thm.lagrange-inversion` Lagrange 反演公式

记 $H(w(x))=\sum_{m\ge0}c_mx^m$，代入 $x=f(t)$ 得 $H(t)=\sum_mc_mf(t)^m$。因 $f(0)=0$，用形式幂级数的链式法则逐项求导并乘以 $\varphi(t)^n=t^nf(t)^{-n}$：
$$H'(t)\varphi(t)^n=\sum_{m\ge1}m\,c_m\,t^n f^{m-n-1}f'\quad\in K((t)).$$
这里 $K((t))$ 允许有限多个负幂。对 Laurent 单项式仍令 $D(t^j)=jt^{j-1}$，比较系数的乘积法则仍成立，因为每个系数只有有限项贡献。对 $ff^{-1}=1$ 求导得 $D(f^{-1})=-f^{-2}Df$，再对 $f^{-1}$ 的正整数次幂用乘积法则，就得到负整数次幂的求导公式。右边第 $m$ 项的最低可能次数为 $m-1$，故仍可逐

> 续见 proofs/imp.lagrange-inversion.7.md
