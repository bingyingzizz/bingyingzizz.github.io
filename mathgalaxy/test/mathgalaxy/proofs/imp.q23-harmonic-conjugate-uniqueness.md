# Cauchy–Riemann 方程使差的两个偏导均为零
`imp.q23-harmonic-conjugate-uniqueness` · 推出 · strong 边 · 根 `../`

`def.harmonic-conjugate` 共轭调和函数 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `def.connected` 连通与连通分量 + `thm.mean-value-multi` 多元中值定理 → `prop.harmonic-conjugate-uniqueness` 共轭调和函数的唯一性

由 `def.harmonic-conjugate`，$f_j=u+iv_j$ 全纯，故 $f_1-f_2=i(v_1-v_2)$ 全纯。由 `thm.cauchy-riemann`，其纯虚部 $w=v_1-v_2$ 的两个偏导均为零。沿小圆盘内的线段应用实中值定理，$w$ 在每个小圆盘上常值，即局部常值。固定一点的值，其水平集与补集均开，由 `def.connected`，整个区域上 $w$ 常值。反之，给 $v$ 加实常数不改变全纯性。
