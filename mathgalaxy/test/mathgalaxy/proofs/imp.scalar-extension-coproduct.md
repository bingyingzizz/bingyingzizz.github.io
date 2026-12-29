# 由交换环的推出得到代数余积，再验证基变换公式
`imp.scalar-extension-coproduct` · 推出 · strong 边 · 根 `../`

`prop.ring-tensor-coproduct` 交换环的纤维余积是张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.algebra-over-ring` 环上的代数 → `prop.scalar-extension-coproduct` 纤维余积与基变换

**代数余积。** 由 `prop.ring-tensor-coproduct`，在交换环中，$S\leftarrow R\to T$ 的推出是 $S\otimes_R T$，两条结构映射把 $s,t$ 分别送到 $s\otimes1,1\otimes t$。它们与 $R$ 的结构映射复合得到同一条 $R\to S\otimes_R T$，从而给出 $R$-代数结构。任意两个到交换 $R$-代数 $U$ 的 $R$-代数同态自动在 $R$ 上相等，因此经推出唯一分解。所得环同态也与 $R$ 的作用相容，所以是代数同态。由于 $R$ 是此范畴

> 续见 proofs/imp.scalar-extension-coproduct.2.md
