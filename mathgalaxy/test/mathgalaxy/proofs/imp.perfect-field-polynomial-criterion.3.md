# 对不可约多项式添根，再对代数元取极小多项式
`imp.perfect-field-polynomial-criterion` · 推出 · strong 边 · 根 `../`

`def.perfect-field` 完全域 + `def.separable-extension` 可分扩张 + `def.separable-element` 可分代数元 + `def.irreducible-poly` 不可约多项式 + `def.separable-irreducible-polynomial` 可分不可约多项式 + `lem.adjoin-root` 添入一个根的次数上界 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.finite-extension-characterization` 有限扩张的刻画 → `prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据

反之，若每个不可约多项式都可分，任取代数扩张 $K/F$ 和 $\alpha\in K$。由同一极小多项式定理，$\alpha$ 的极小多项式不可约，因而是可分不可约多项式。这说明每个 $\alpha$ 都在 $F$ 上可分，即 $K/F$ 是可分扩张，故 $F$ 完全。

> 结论：域 $F$ 完全当且仅当它的每个不可约多项式在分裂域中都无重根。
