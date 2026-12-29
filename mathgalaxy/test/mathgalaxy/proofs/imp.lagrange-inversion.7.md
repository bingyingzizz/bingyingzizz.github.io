# Lagrange 反演的证明（形式 Laurent 级数与万有系数）
`imp.lagrange-inversion` · 推出 · strong 边 · 根 `../`

`prop.formal-series-laws` 形式幂级数的运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.ring-unitization` 非含幺环的单位化 + `thm.induction` 归纳原理与递推定义 → `thm.lagrange-inversion` Lagrange 反演公式

项提取系数。取 $t^{n-1}$ 的系数，即 $f^{m-n-1}f'$ 的 $t^{-1}$ 系数（留数）。当 $m\ne n$ 时 $f^{m-n-1}f'=\bigl(f^{m-n}/(m-n)\bigr)'$ 是形式级数的导数，只有常数项求导可能产生 $t^{-1}$ 项，但其系数乘以零，故导数没有这一项，留数为 $0$。当 $m=n$ 时，写 $f=t\,u(t)$（$u(0)\ne0$），则 $f'/f=1/t+u'/u$，$u'/u$ 是幂级数，留数为 $1$。所以
$$[t^{n-1}]\,H'\varphi^n=n\,c_n=n\,[x^n]H(w).$$
当 $R$ 有单位元且 $n$ 在其中可逆时，两端同乘 $n^{-1}$，再取 $H(t)=t$ 便得到 $w$ 的系数公式。
