# 分别构造密度，再对划分求上确界
`imp.L1-signed` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `thm.hahn-decomposition` Hahn 分解定理 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.rn-complex` 复测度的 Radon–Nikodym + `prop.total-variation-basics` 全变差的基本性质 + `thm.dct` 控制收敛定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `thm.simple-approximation` 简单函数逼近 → `prop.L1-signed` L¹(ν) 与全变差

若 $\nu$ 是复测度，则 $\mu$ 有限。对它应用复测度的 Lebesgue 分解，得 $\nu=\lambda+g\mu$，其中 $g\in L^1(\mu)$，$\lambda\perp\mu$。又 $\lambda=\nu-g\mu\ll\mu$，故 $\lambda=0$：它集中于一个 $\mu$-零集，同时在该集的每个可测子集上为零。由密度的全变差公式，对每个可测集 $E$ 都有
$$\int_E |g|\,d\mu=\mu(E)=\int_E 1\,d\mu.$$
有限基准测度下密度几乎处处唯一，故 $|g|=1$ 几乎处处。

> 续见 proofs/imp.L1-signed.3.md
