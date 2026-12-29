# 沿预复合与右 Kan 延拓的伴随转移层条件
`imp.cocontinuous-covering-lifting` · 推出 · strong 边 · 根 `../`

`def.cocontinuous-functor` 余连续函子 + `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `lem.yoneda` 米田引理 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.sieve-covering-equivalent` 覆盖筛的四条等价 + `def.topos-morphism` 拓扑斯的态射 → `prop.cocontinuous-covering-lifting` 余连续函子的覆盖提升判据

**余连续推出覆盖提升。** 设 $R$ 覆盖 $X=g(X')$，并记 $S$ 为满足 $g(f')\in R$ 的箭头组成的筛。此时 $(\ast)$ 对每个层 $F$ 都是双射，由 `thm.sheafification` 的泛性质，$a'g^*R\to a'g^*h_X$ 是同构。恒等箭头 $1_{g(X')}$ 对应态射 $h_{X'}\to g^*h_X$，沿它拉回 $g^*R$ 恰得 $S\subseteq h_{X'}$。层化保持拉回，故 $a'S\to a'h_{X'}$ 是同构。由 `prop.sieve-covering-equivalent`，$S$ 覆盖 $X'$。

> 续见 proofs/imp.cocontinuous-covering-lifting.5.md
