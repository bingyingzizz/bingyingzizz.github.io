# 对划分作公共细分，再用扇形估计密度的模
`imp.total-variation-basics` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 → `prop.total-variation-basics` 全变差的基本性质

与中心方向的夹角至多为 $\pi/m$。由复积分的定义及实积分的线性性，旋转后取实部等于对旋转后的实部积分，得到
$$|\nu(F_k)|\ge\operatorname{Re}(e^{-i\theta_k}\nu(F_k))=\int_{F_k}\operatorname{Re}(e^{-i\theta_k}f)\,d\mu\ge\cos(\pi/m)\int_{F_k}|f|\,d\mu.$$
求和后左端不超过全变差。令 $m\to\infty$，余弦趋于一，得到所需下界。整个计算只用给定的密度，无需另取公共基准测度。
