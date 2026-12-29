# 对不可约多项式添根，再对代数元取极小多项式
`imp.perfect-field-polynomial-criterion` · 推出 · strong 边 · 根 `../`

`def.perfect-field` 完全域 + `def.separable-extension` 可分扩张 + `def.separable-element` 可分代数元 + `def.irreducible-poly` 不可约多项式 + `def.separable-irreducible-polynomial` 可分不可约多项式 + `lem.adjoin-root` 添入一个根的次数上界 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.finite-extension-characterization` 有限扩张的刻画 → `prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据

设 $F$ 完全，取不可约多项式 $f\in F[x]$。由 `lem.adjoin-root`，在有限扩张 $F(\alpha)/F$ 中可取 $f$ 的一个根 $\alpha$。由 `thm.finite-extension-characterization`，这个扩张是代数扩张，故为可分扩张。于是 $\alpha$ 的极小多项式没有重根。由 `prop.algebraic-minimal-polynomial`，它整除 $f$，由不可

> 续见 proofs/imp.perfect-field-polynomial-criterion.2.md
