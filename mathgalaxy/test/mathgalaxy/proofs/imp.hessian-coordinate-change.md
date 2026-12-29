# Hessian 的坐标变换
`imp.hessian-coordinate-change` · 推出 · strong 边 · 根 `../`

`def.hessian` Hessian 矩阵 + `thm.mixed-partials` 混合偏导相等 + `thm.chain-rule-multi` 多元链式法则 + `thm.derivative-rules` 求导法则 + `thm.sylvester-law-inertia` 惯性定理 → `prop.hessian-coordinate-change` Hessian 的坐标变换

由链式法则得 $\partial_j(f\circ\psi)=\sum_i(\partial_i f\circ\psi)\partial_j\psi_i$。再对第 $k$ 个变量求导，由乘积法则和链式法则，在 $b$ 处得到
$$\sum_{i,l}(\partial_l\partial_i f)(a)P_{lk}P_{ij}+\sum_i(\partial_i f)(a)\partial_k\partial_j\psi_i(b).$$
这正是右侧的第 $(k,j)$ 项。临界点处第二项消失。混合偏导相等使两个 Hessian 都对称，且对 $\psi^{-1}\circ\psi$ 求导可知 $P$ 可逆。由 Sylvester 惯性定律即得结论。
