# 用嵌入延拓刻画正规性，再取限制映射的商
`imp.infinite-galois-normal-intermediate` · 推出 · strong 边 · 根 `../`

`cor.infinite-galois-restriction` 限制同态的满性 + `thm.infinite-galois-fixed-field` 任意 Galois 扩张的不动域 + `thm.normal-extension-embedding-extends` 正规代数扩张中的嵌入延拓 + `lem.isomorphism-extension` 同构延拓 + `cor.normal-upstairs` 正规扩张扩大基域仍正规 + `prop.separable-intermediate` 可分扩张传到中间域 + `thm.first-iso` 群的第一同构定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.normal-extension` 正规扩张 + `def.normal-subgroup` 正规子群 → `prop.infinite-galois-normal-intermediate` 正规中间域与正规子群

设不可约多项式 $g\in F[x]$ 有根 $a\in L$。它在 $E$ 中分裂。对每个根 $b$，先由单扩张同构延拓引理得到把 $a$ 送到 $b$ 的同构 $F(a)\to F(b)$，再由正规扩张的嵌入延拓定理得到 $\sigma\in G$ 使 $\sigma(a)=b$。于是 $b\in\sigma L=L$，故 $L/F$ 正规。

> 续见 proofs/imp.infinite-galois-normal-intermediate.5.md
