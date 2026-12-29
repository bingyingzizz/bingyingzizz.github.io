# 加权平方和控制中点，构造分离的单位向量对
`imp.strict-c0-renorming` · 推出 · strong 边 · 根 `../`

`def.strictly-convex` 严格凸 + `def.uniformly-convex` 一致凸 + `def.norm-equivalence` 等价范数 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `thm.geometric-series` 几何级数 + `thm.cauchy-criterion` Cauchy 收敛准则 + `thm.parallelogram-inner-product` 平行四边形法则 + `prop.norm-equivalence-criteria` 等价范数的判据 → `prop.strict-c0-renorming` 严格凸而非一致凸的等价范数

三角不等式和 $(a+b)^2\le2(a^2+b^2)$ 得 $\|(x+y)/2\|_\infty^2\le(\|x\|_\infty^2+\|y\|_\infty^2)/2$，对 $Tx,Ty$ 用平行四边形恒等式可得
$$N((x+y)/2)^2\le (N(x)^2+N(y)^2)/2-\|T(x-y)\|_2^2/4.$$
因 $T$ 单射，两个不同单位向量的中点在开球内。
对 $n\ge2$，令 $d_n=\sqrt{3/2+2^{-n}}$，$x_n=(e_1+e_n)/d_n$，$y_n=(e_1-e_n)/d_n$。二者的 $N$ 范数均为一，距离至少 $2/d_n>1$，中点范数 $\sqrt{3/2}/d_n\to1$，故在 $\varepsilon=1$ 时不存在一致凸所需的正数 $\delta$。
