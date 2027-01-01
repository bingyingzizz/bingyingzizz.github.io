# 有限上集拓扑中直接计算商和拉回
`imp.cg-colimits-not-universal` · 推出 · strong 边 · 根 `../`

`def.first-countable` 第一可数空间 + `def.sequential-space` 序列空间 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `ex.cg-examples` 紧生成空间的例子 + `def.quotient-topology` 商拓扑 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 → `ex.cg-colimits-not-universal` 紧生成空间中拉回不保商的反例

系有两个投影，$q$ 是它们的余等化子（由商拓扑的泛性质）。
沿 $B$ 的含入拉回，由 `prop.cg-limits-colimits`，拉回对象同胚于普通拉回再取 $k$。普通拉回同胚于 $q^{-1}(B)=\{a_0,b_2\}$，两点分别在两开闭分量中，故它是离散空间，且 $k$-化不改变。$B$ 的开集却只有 $\emptyset,\{2\},B$。拉回映射是连续双射但不是商映射，因为 $\{0\}$ 的逆像开而它本身不在 $B$ 中开。
若任意拉回均保持余极限，该映射应

> 续见 proofs/imp.cg-colimits-not-universal.3.md
