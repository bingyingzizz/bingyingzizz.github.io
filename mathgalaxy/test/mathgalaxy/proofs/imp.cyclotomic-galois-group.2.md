# 比较单位群的阶与分圆扩张的次数
`imp.cyclotomic-galois-group` · 推出 · strong 边 · 根 `../`

`prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.cyclotomic-embedding` 添入单位根的 Galois 群 + `thm.cyclotomic-irreducible` 分圆多项式在有理数域上不可约 + `prop.zmodn-units` 剩余类环的单位群 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 → `cor.cyclotomic-galois-group` 分圆域的 Galois 群

由 `thm.cyclotomic-irreducible`，$[\mathbb Q(\zeta):\mathbb Q]=\varphi(n)$。有限 Galois 扩张判据给出 Galois 群的阶也为 $\varphi(n)$。由剩余类的可逆判据，目标单位群恰有 $\varphi(n)$ 个元素。因此单射必满，逆同构便是题中的 $[a]\mapsto\sigma_a$。当 $n=1$ 时两边都是平凡群。
