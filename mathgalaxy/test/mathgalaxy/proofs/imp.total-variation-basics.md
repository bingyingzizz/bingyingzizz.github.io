# 对划分作公共细分，再用扇形估计密度的模
`imp.total-variation-basics` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 → `prop.total-variation-basics` 全变差的基本性质

**(a) 从划分到测度。** 空集的每个划分都给出零。只取 $E$ 本身作一块，便得 $|\nu(E)|\le|\nu|(E)$。

先处理符号测度。由 Jordan 分解，任意划分都满足
$$\sum_j|\nu(E_j)|\le\sum_j(\nu^+(E_j)+\nu^-(E_j))=\nu^+(E)+\nu^-(E).$$
用 Hahn 分解的正集和负集把 $E$ 切成两块，第一块只有正变差，第二块只有负变差，恰好达到这个上界。因此全变差是两个正测度之和，即使其中一个取无穷值也成立。

> 续见 proofs/imp.total-variation-basics.2.md
