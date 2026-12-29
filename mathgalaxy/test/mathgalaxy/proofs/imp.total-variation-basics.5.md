# 对划分作公共细分，再用扇形估计密度的模
`imp.total-variation-basics` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 → `prop.total-variation-basics` 全变差的基本性质

对复值可积密度，先对每块用 `prop.integral-abs-ineq`。由 `prop.integral-gives-ac`，对密度的模作积分得到正测度，故任一划分都满足
$$\sum_j|\nu(E_j)|\le\sum_j\int_{E_j}|f|\,d\mu=\int_E|f|\,d\mu.$$
为得到下界，要让每块上的函数值方向尽量一致。取整数 $m\ge3$，把非零复平面分为 $m$ 个等角的半开扇形。将 $E$ 按函数值所属扇形分成 $F_k$，零值另作一块。扇形是 Borel 集，故每块可测。若 $\theta_k$ 是第 $k$ 个扇形角平分射线的辐角，则该块上函数值

> 续见 proofs/imp.total-variation-basics.6.md
