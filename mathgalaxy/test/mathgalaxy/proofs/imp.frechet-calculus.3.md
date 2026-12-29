# 沿直线取极限，复合余项，再以实泛函检验增量
`imp.frechet-calculus` · 推出 · strong 边 · 根 `../`

`thm.frechet-derivative` Fréchet 导数 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.mvt` Lagrange 中值定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.gateaux-derivative` Gâteaux 导数 → `prop.frechet-calculus` Fréchet 导数的基本性质

若 $w=f(b)-f(a)=0$，取 $c=1/2$ 即可。否则在 $F$ 的底层实空间上，令 $\ell(tw)=t\|w\|$，用 Hahn–Banach 保范延拓到全空间。令 $u(t)=\ell(f(a+t(b-a)))$。由第一条的方向导数公式及 $\ell$ 的连续实线性，$u$ 在 $(0,1)$ 上的导数为 $u^\prime(t)=\ell(Df(a+t(b-a))(b-a))$。又 $u$ 在 $[0,1]$ 上连续，由一元中值定理，存在 $0<c<1$ 使
$$\|w\|=\ell(Df(a+c(b-a))(b-a))\le\|Df(a+c(b-a))\|\,\|b-a\|.$$
当开线段上的导数范数有界时，用这些范数的上确界替代右边对应的因子即得第二种估计。
