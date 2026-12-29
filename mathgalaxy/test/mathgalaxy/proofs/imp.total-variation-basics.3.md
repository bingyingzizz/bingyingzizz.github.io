# 对划分作公共细分，再用扇形估计密度的模
`imp.total-variation-basics` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 → `prop.total-variation-basics` 全变差的基本性质

，
$$\sum_j|\nu(E_j)|\le\sum_n\sum_j|\nu(E_j\cap A_n)|\le\sum_n|\nu|(A_n).$$
对左端取上确界即得一个方向。反过来，给定 $\varepsilon>0$ 和正整数 $N$，对前 $N$ 个集合各选一个划分，使对应的和与其全变差相差小于 $\varepsilon/N$。把这些划分合并，再把剩余部分作为一块，就得到 $E$ 的划分。于是
$$|\nu|(E)\ge\sum_{n=1}^N|\nu|(A_n)-\varepsilon.$$
先令误差趋于零，再令 $N\to\infty$，得到反向不等式。

> 续见 proofs/imp.total-variation-basics.4.md
