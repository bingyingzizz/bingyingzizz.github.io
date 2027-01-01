# 有限上集拓扑中直接计算商和拉回
`imp.cg-colimits-not-universal` · 推出 · strong 边 · 根 `../`

`def.first-countable` 第一可数空间 + `def.sequential-space` 序列空间 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `ex.cg-examples` 紧生成空间的例子 + `def.quotient-topology` 商拓扑 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 → `ex.cg-colimits-not-universal` 紧生成空间中拉回不保商的反例

有限拓扑空间每点只有有限多个开邻域，故本身第一可数；由 `prop.first-countable-closure` 和 `def.sequential-space` 都是序列空间，再由 `ex.cg-examples` 可知它们紧生成。因此这里对任一有限空间作 $k$-化不改变拓扑。
对 $U\subseteq Q$，$q^{-1}(U)$ 在 $X$ 中开恰当在两个二点链上都是上集，即
$$0\in U\implies1\in U,\qquad 1\in U\implies2\in U.$$
这等价于 $U$ 是三点链上的上集，故满射 $q$ 为商映射。其商纤维上的等价关

> 续见 proofs/imp.cg-colimits-not-universal.2.md
