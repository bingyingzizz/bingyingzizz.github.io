# 用局部有限性构造分离函数，再对各层的伪距离加权求和
`imp.pcp-nagata-smirnov` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.sigma-locally-finite` 可数并的局部有限族 + `lem.urysohn` Урысон 引理 + `prop.metric-discrete-base` 度量空间的分层离散基 + `thm.uniform-limit-continuous` 一致收敛保连续 → `thm.nagata-smirnov` 局部有限基度量化定理

**逐层构造距离。** 对每个基元 $B$ 和正整数 $m$，由 `lem.urysohn` 取连续函数 $f_{B,m}:X\to[0,1]$，使它在 $\overline{V_m(B)}$ 上为 $1$，在 $X\setminus B$ 上为 $0$。设
$$d_{n,m}(x,y)=\sup_{B\in\mathcal B_n}|f_{B,m}(x)-f_{B,m}(y)|,\qquad
d(x,y)=\sum_{n,m\ge1}2^{-n-m}d_{n,m}(x,y).$$
空层取零。在任一对点附近，同一层只有有限多个基元可能给出非零项，所以上确界局部是有限个连续函数与零的最大值。每项在对角线上取零，非负且对称。

> 续见 proofs/imp.pcp-nagata-smirnov.5.md
