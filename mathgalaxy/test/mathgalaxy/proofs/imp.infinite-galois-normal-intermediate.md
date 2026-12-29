# 用嵌入延拓刻画正规性，再取限制映射的商
`imp.infinite-galois-normal-intermediate` · 推出 · strong 边 · 根 `../`

`cor.infinite-galois-restriction` 限制同态的满性 + `thm.infinite-galois-fixed-field` 任意 Galois 扩张的不动域 + `thm.normal-extension-embedding-extends` 正规代数扩张中的嵌入延拓 + `lem.isomorphism-extension` 同构延拓 + `cor.normal-upstairs` 正规扩张扩大基域仍正规 + `prop.separable-intermediate` 可分扩张传到中间域 + `thm.first-iso` 群的第一同构定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.normal-extension` 正规扩张 + `def.normal-subgroup` 正规子群 → `prop.infinite-galois-normal-intermediate` 正规中间域与正规子群

由正规扩张扩大基域仍正规以及可分扩张的中间域判据，$E/L$ 仍是 Galois 扩张。记 $U=\operatorname{Aut}_{L}(E)$。逐点固定 $\sigma L$ 的条件等价于 $\sigma^{-1}\tau\sigma$ 逐点固定 $L$，这里 $\tau$ 是待检验的自同构。因此 $\operatorname{Aut}_{\sigma L}(E)=\sigma U\sigma^{-1}$。同

> 续见 proofs/imp.infinite-galois-normal-intermediate.2.md
