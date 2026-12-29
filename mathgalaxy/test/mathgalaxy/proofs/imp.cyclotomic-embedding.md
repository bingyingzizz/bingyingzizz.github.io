# 以生成元的像记录自同构
`imp.cyclotomic-embedding` · 推出 · strong 边 · 根 `../`

`prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `prop.cyclic-automorphisms` 有限循环群的自同构群 → `prop.cyclotomic-embedding` 添入单位根的 Galois 群

由单位根群的阶与本原根计数，全部 $n$ 次单位根构成 $n$ 阶循环群。任取本原 $n$ 次单位根 $\zeta$，即这个群的一个生成元，它的幂就包含所有根。分裂域由这些根生成，所以 $L=F(\zeta)$。因 $\zeta$ 满足 $X^n-1$，它在 $F$ 上代数。由 `thm.simple-algebraic-degree`，$[L:F]$ 等于其极小多项式的次数，故有限。所有 $n$ 个根互异，由有限 Galois 扩张判据，$L/F$ 是 Galois 扩张。

> 续见 proofs/imp.cyclotomic-embedding.2.md
