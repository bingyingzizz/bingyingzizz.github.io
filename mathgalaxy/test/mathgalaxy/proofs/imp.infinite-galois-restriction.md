# 由正规性保证限制良定，用嵌入延拓证明满射
`imp.infinite-galois-restriction` · 推出 · strong 边 · 根 `../`

`thm.normal-extension-embedding-extends` 正规代数扩张中的嵌入延拓 + `def.normal-extension` 正规扩张 → `cor.infinite-galois-restriction` 限制同态的满性

取 $\sigma\in\operatorname{Aut}_{F}(E)$。对 $c\in L$，$\sigma(c)$ 是 $c$ 在 $F$ 上极小多项式的根；$L/F$ 正规，故它在 $L$ 中，即 $\sigma(L)\subseteq L$。对 $\sigma^{-1}$ 同样成立，所以限制是 $L$ 的自同构。对两个这样的自同构，先复合再限制与先各自限制再复合在 $L$ 上逐点相同，故限制是群同态。

给定 $L$ 的任一固定 $F$ 的自同构，与含入 $L\hookrightarrow E$ 复合，由 $E/F$ 正规代数及嵌入延拓定理，所得嵌入延拓为 $E$ 的固定 $F$ 的自同构。故限制满射。限制为恒等即固定 $L$ 逐点，故核为 $\operatorname{Aut}_{L}(E)$。 ∎
