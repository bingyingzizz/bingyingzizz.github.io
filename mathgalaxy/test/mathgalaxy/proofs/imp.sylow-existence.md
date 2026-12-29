# 用子集的稳定子实现指定的阶
`imp.sylow-existence` · 推出 · strong 边 · 根 `../`

`prop.group-basic` 群的基本性质 + `lem.binomial-prime-power-valuation` 素数幂二项式系数的赋值 + `prop.action-partition` 轨道构成划分 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `prop.sylow-existence` Sylow 子群的存在性

固定 $i$，让 $G$ 以左平移作用于自身所有大小为 $p^i$ 的子集。左乘 $g$ 的逆是左乘 $g^{-1}$，所以子集的大小不变，作用公理由乘法结合律与单位元性质给出。由二项式系数的计数意义，这些子集共有 $\binom{|G|}{p^i}$ 个。由素数幂二项式系数的赋值公式，$\binom{|G|}{p^i}$ 中 $p$ 的指数恰为 $a-i$。按轨道划分，必有一条轨道的大小不

> 续见 proofs/imp.sylow-existence.2.md
