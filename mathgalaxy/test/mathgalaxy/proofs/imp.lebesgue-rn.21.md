# 「要么奇异、要么有下界」$\implies$ Lebesgue–Radon–Nikodym
`imp.lebesgue-rn` · 推出 · strong 边 · 根 `../`

`lem.singular-or-lower-bound` 要么奇异、要么有下界 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.measure-difference-signed` 正测度之差构造符号测度 + `thm.mct` 单调收敛定理 + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.integrals-equal-iff` 何时两个函数积分处处相同 + `prop.measurable-closure` 可测函数的封闭性 → `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理

则 $\nu(E) = \sum_j \nu_j(E) = \sum_j \bigl( \lambda_j(E) + \int_{E \cap B_j} f_j\,d\mu \bigr) = \lambda(E) + \int_E f\,d\mu$。奇异性：$\lambda_j \perp \mu_j$ 

> 续见 proofs/imp.lebesgue-rn.22.md
