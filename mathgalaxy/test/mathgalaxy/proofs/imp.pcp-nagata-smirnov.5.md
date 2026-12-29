# 用局部有限性构造分离函数，再对各层的伪距离加权求和
`imp.pcp-nagata-smirnov` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.sigma-locally-finite` 可数并的局部有限族 + `lem.urysohn` Урысон 引理 + `prop.metric-discrete-base` 度量空间的分层离散基 + `thm.uniform-limit-continuous` 一致收敛保连续 → `thm.nagata-smirnov` 局部有限基度量化定理

对每个基元先用实数绝对值的三角不等式，再取上确界，可见每项满足三角不等式。各项以 $1$ 为界，而 $n,m\le N$ 的方形部分和以外的权重之和至多为 $2^{1-N}$，故级数一致收敛，给出连续的伪距离。

> 续见 proofs/imp.pcp-nagata-smirnov.6.md
