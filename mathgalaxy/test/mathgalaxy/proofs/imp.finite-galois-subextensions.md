# 在给定扩张中添齐有限多个极小多项式的根
`imp.finite-galois-subextensions` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.normal-closure-exists-unique` 正规闭包的存在性 + `prop.separable-intermediate` 可分扩张传到中间域 + `def.normal-extension` 正规扩张 + `def.galois-extension` Galois 扩张 → `lem.finite-galois-subextensions` Galois 扩张是有限 Galois 子扩张的有向并

空集可取 $K=F$。给定非空有限集 $S\subseteq E$。各元素在 $F$ 上代数，由有限扩张的刻画，$M=F(S)$ 在 $F$ 上有限。取 $S$ 中各元素的极小多项式之积 $f$。由正规性，这些多项式都在 $E$ 中分裂。令 $K$ 为在 $M$ 上添入 $f$ 的全部根所得的子域。它是 $f$ 在 $M$ 上的分裂域，按正规闭包存在性定理，$K/F$ 有限正规。由可分扩张的中间域判据，$K/F$ 也可分，故为有限 Galois 扩张。

> 续见 proofs/imp.finite-galois-subextensions.2.md
