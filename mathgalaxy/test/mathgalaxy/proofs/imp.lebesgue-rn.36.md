# 「要么奇异、要么有下界」$\implies$ Lebesgue–Radon–Nikodym
`imp.lebesgue-rn` · 推出 · strong 边 · 根 `../`

`lem.singular-or-lower-bound` 要么奇异、要么有下界 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.measure-difference-signed` 正测度之差构造符号测度 + `thm.mct` 单调收敛定理 + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.integrals-equal-iff` 何时两个函数积分处处相同 + `prop.measurable-closure` 可测函数的封闭性 → `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理

由逐集积分相等判据，$f=f'$ 在 $B_j$ 上几乎处处成立。对 $j$ 取可数并，合并各例外零集，即得 $f = f'$ $\mu$-a.e.。$\blacksquare$

> 若剩余测度在某个正测度集上支配基准测度的正倍数，就能在该集上提高候选密度，使总积分超过上确界。因此剩余测度必须满足 $\lambda \perp \mu$。
