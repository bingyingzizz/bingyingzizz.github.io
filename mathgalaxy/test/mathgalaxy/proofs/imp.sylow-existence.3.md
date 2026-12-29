# 用子集的稳定子实现指定的阶
`imp.sylow-existence` · 推出 · strong 边 · 根 `../`

`prop.group-basic` 群的基本性质 + `lem.binomial-prime-power-valuation` 素数幂二项式系数的赋值 + `prop.action-partition` 轨道构成划分 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `prop.sylow-existence` Sylow 子群的存在性

取这条轨道里的子集 $A$。由轨道–稳定子定理，$|G|=|G\cdot A|\,|G_A|$，其中轨道大小所含的 $p$ 的指数至多为 $a-i$，所以 $p^i\mid |G_A|$。另一方面，固定 $x\in A$，对 $g\in G_A$ 有 $gx\in A$。右消去律说明 $g\mapsto gx$ 是从稳定子到 $A$ 的单射。因此 $|G_A|\le p^i$，只能取等。

> 设有限群 $G$ 的阶为 $p^a m$，其中 $p$ 为素数，$a$ 为非负整数，$m$ 为正整数，且 $p\nmid m$。对每个满足 $0\le i\le a$ 的整数 $i$，都有一个阶为 $p^i$ 的子群。取 $i=a$ 就得到 Sylow $p$-子群。
