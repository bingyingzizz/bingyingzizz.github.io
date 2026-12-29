# 分别构造密度，再对划分求上确界
`imp.L1-signed` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `thm.hahn-decomposition` Hahn 分解定理 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.rn-complex` 复测度的 Radon–Nikodym + `prop.total-variation-basics` 全变差的基本性质 + `thm.dct` 控制收敛定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `thm.simple-approximation` 简单函数逼近 → `prop.L1-signed` L¹(ν) 与全变差

**(a)** 由 $|\nu(E)|\le|\nu|(E)$，全变差的零集及其每个可测子集都被 $\nu$ 赋值为零。记 $\mu=|\nu|$。

若 $\nu$ 是符号测度，取 Hahn 分解 $X=P\sqcup N$。Jordan 分解给出 $\mu=\nu^++\nu^-$，两部分分别集中于 $P,N$，且至少一个有限。令 $g=1_P-1_N$，则
$$\int_E g\,d\mu=\mu(E\cap P)-\mu(E\cap N)=\nu(E).$$
这里 $|g|=1$ 处处成立，不需要基准测度为 $\sigma$-有限。

> 续见 proofs/imp.L1-signed.2.md
