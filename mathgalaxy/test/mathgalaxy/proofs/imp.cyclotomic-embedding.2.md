# 以生成元的像记录自同构
`imp.cyclotomic-embedding` · 推出 · strong 边 · 根 `../`

`prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `prop.cyclic-automorphisms` 有限循环群的自同构群 → `prop.cyclotomic-embedding` 添入单位根的 Galois 群

任取 $\sigma\in\operatorname{Gal}(L/F)$。因 $\sigma(\zeta^j)^n=\sigma((\zeta^j)^n)=1$，它把单位根送到单位根。对 $\sigma^{-1}$ 同理，故 $\sigma$ 限制到整个单位根群上给出自同构。限制与复合相容，故得到群同态。若两个自同构在单位根群上的限制相同，它们特别在 $\zeta$ 上一致，故在 $F(\zeta)$ 上一致。这说明限制映射单射。

> 续见 proofs/imp.cyclotomic-embedding.3.md
