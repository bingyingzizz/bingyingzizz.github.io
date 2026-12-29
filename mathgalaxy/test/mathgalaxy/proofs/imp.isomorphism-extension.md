# 由不可约多项式的商域延拓同构
`imp.isomorphism-extension` · 推出 · strong 边 · 根 `../`

`thm.simple-extension-structure` 单扩张的结构定理 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.isomorphism-extension` 同构延拓

逐项对系数施行 $\sigma$ 给出保次数的多项式环同构，逆映射逐项施行 $\sigma^{-1}$。若 $p^\sigma$ 有正次数因子的分解，用逆映射就会分解 $p$，故 $p^\sigma$ 也不可约。

由代数元的求值核判据，$\alpha$ 的极小多项式整除 $p$，因而与 $p$ 只差一个非零常数倍。对 $\alpha'$ 和 $p^\sigma$ 同理。于是两边的求值核分别为 $(p)$ 与 $(p^\sigma)$，系数同构恰把前者送到后者。

> 续见 proofs/imp.isomorphism-extension.2.md
