# 分别构造密度，再对划分求上确界
`imp.L1-signed` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.integral-signed-measure` 对符号测度与复测度的积分 + `thm.hahn-decomposition` Hahn 分解定理 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.rn-complex` 复测度的 Radon–Nikodym + `prop.total-variation-basics` 全变差的基本性质 + `thm.dct` 控制收敛定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `thm.simple-approximation` 简单函数逼近 → `prop.L1-signed` L¹(ν) 与全变差

**(b)** 对示性函数，积分换算正是 (a)，线性延拓到可积简单函数。一般的 $f\in L^1(\mu)$ 可由简单函数逼近定理取简单函数 $s_n$ 逐点趋于 $f$ 且 $|s_n|\le |f|$。于是 $s_ng\to fg$ 且 $|s_ng|\le|f|$ 几乎处处。对右侧用控制收敛；对左侧按 `def.integral-signed-measure` 把实、虚部的 Jordan 分量分别处理，每个正测度都不超过 $\mu$，因为每个分量在可测集上的绝对值都不超过该集的全变差，取 Hahn 正负集

> 续见 proofs/imp.L1-signed.4.md
