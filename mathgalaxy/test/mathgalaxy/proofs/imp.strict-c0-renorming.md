# 加权平方和控制中点，构造分离的单位向量对
`imp.strict-c0-renorming` · 推出 · strong 边 · 根 `../`

`def.strictly-convex` 严格凸 + `def.uniformly-convex` 一致凸 + `def.norm-equivalence` 等价范数 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `thm.geometric-series` 几何级数 + `thm.cauchy-criterion` Cauchy 收敛准则 + `thm.parallelogram-inner-product` 平行四边形法则 + `prop.norm-equivalence-criteria` 等价范数的判据 → `prop.strict-c0-renorming` 严格凸而非一致凸的等价范数

记 $Tx=(2^{-n/2}x_n)_n$。由 $\sum_{n\ge1}2^{-n}=1$，有 $\|Tx\|_2\le\|x\|_\infty$，故 $\|x\|_\infty\le N(x)\le\sqrt2\|x\|_\infty$。对两分量的范数分别用三角不等式，再用二维欧氏三角不等式，得到 $N$ 的三角不等式。齐次性和正定性直接成立。上确界范数下的 Cauchy 列逐坐标收敛，在一致误差界中令一列指标趋于无穷，得到一致收敛。极限由任一足够接近它的零列控制尾部，故仍是零列。由等价范数的判据知 $N$ 也完备。
由

> 续见 proofs/imp.strict-c0-renorming.2.md
