# 分别构造密度，再对划分求上确界
`imp.L1-signed` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `thm.hahn-decomposition` Hahn 分解定理 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.rn-complex` 复测度的 Radon–Nikodym + `prop.total-variation-basics` 全变差的基本性质 + `thm.dct` 控制收敛定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `thm.simple-approximation` 简单函数逼近 → `prop.L1-signed` L¹(ν) 与全变差

的交即可。故
$$\left|\int f\,d\nu\right|=\left|\int fg\,d\mu\right|\le\int|fg|\,d\mu=\int|f|\,d\mu.$$

> 续见 proofs/imp.L1-signed.5.md
