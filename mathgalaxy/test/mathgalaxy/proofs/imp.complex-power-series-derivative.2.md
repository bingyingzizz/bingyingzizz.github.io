# 用二次形式导数的绝对值级数估计复差商
`imp.complex-power-series-derivative` · 推出 · strong 边 · 根 `../`

`lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.complex-field` 复数域与模的乘法性 + `prop.complex-triangle` 模长的三角不等式 + `def.holomorphic` 全纯函数 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 → `thm.complex-power-series-derivative` 复幂级数的逐项求导

取 $0<|h|<r-|w|$，令 $v=w+h$，则 $|v|<r$。对 $n\ge2$ 两次作幂差分解，得
$$\frac{v^n-w^n}{h}-nw^{n-1}=\sum_{k=1}^{n-1}w^{n-1-k}\sum_{j=0}^{k-1}v^j w^{k-1-j}h.$$
右端有 $n(n-1)/2$ 项，由模的乘法性，每一项的模至多为 $r^{n-2}|h|$。常数项和一次项的差商误差均为零。对有限部分和用模长的三角不等式，再固定 $h$ 令截断次数趋于无穷。由于分子两项与导数级数均收敛，且模的变化不超过差的模，得到
$$\left|\frac{F(z+h)-F(z)}h-\sum_{n\ge1}n a_n w^{n-1}\right|\le C|h|.$$
当复增量 

> 续见 proofs/imp.complex-power-series-derivative.3.md
