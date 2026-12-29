# 分别构造密度，再对划分求上确界
`imp.L1-signed` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `thm.hahn-decomposition` Hahn 分解定理 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.rn-complex` 复测度的 Radon–Nikodym + `prop.total-variation-basics` 全变差的基本性质 + `thm.dct` 控制收敛定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `thm.simple-approximation` 简单函数逼近 → `prop.L1-signed` L¹(ν) 与全变差

**(c)** 在和有定义且仍为符号测度或复测度时，对每个有限或可数可测划分 $E=\bigsqcup_j E_j$ 有
$$\sum_j|(\nu_1+\nu_2)(E_j)|\le\sum_j|\nu_1(E_j)|+\sum_j|\nu_2(E_j)|\le|\nu_1|(E)+|\nu_2|(E).$$
对左边取上确界即得所求。限制到有限符号测度或复测度，变差总量有限，由划分公式有绝对齐次性，且变差总量为零时每个可测集的测度值都为零，故得到范数。
