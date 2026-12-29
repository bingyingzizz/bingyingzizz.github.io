# 比较单位群的阶与分圆扩张的次数
`imp.cyclotomic-galois-group` · 推出 · strong 边 · 根 `../`

`prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.cyclotomic-embedding` 添入单位根的 Galois 群 + `thm.cyclotomic-irreducible` 分圆多项式在有理数域上不可约 + `prop.zmodn-units` 剩余类环的单位群 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 → `cor.cyclotomic-galois-group` 分圆域的 Galois 群

由 `prop.roots-of-unity-cyclic`，$X^n-1$ 在 $\mathbb C$ 中恰有 $n$ 个根，它们就是 $\zeta$ 的 $n$ 个不同的幂。因此 $\mathbb Q(\zeta)$ 是 $X^n-1$ 在 $\mathbb Q$ 上的分裂域。由 `prop.cyclotomic-embedding`，它是 Galois 扩张，且以 $\sigma(\zeta)=\zeta^a$ 确定的映射是从 Galois 群到模 $n$ 单位群的单射群同态。

> 续见 proofs/imp.cyclotomic-galois-group.2.md
