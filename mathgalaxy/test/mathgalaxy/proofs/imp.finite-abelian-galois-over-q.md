# 通过分圆域的单位群表示，取满同态之核的不动域
`imp.finite-abelian-galois-over-q` · 推出 · strong 边 · 根 `../`

`prop.finite-abelian-unit-quotient` 有限阿贝尔群是剩余类环单位群的商 + `cor.cyclotomic-galois-group` 分圆域的 Galois 群 + `prop.galois-quotient-realization` 有限 Galois 群的商与核的不动域 → `cor.finite-abelian-galois-over-q` 有限阿贝尔群都是有理数域上的 Galois 群

由 `prop.finite-abelian-unit-quotient`，取正整数 $N$ 及满同态 $u:(\mathbb Z/N\mathbb Z)^\times\twoheadrightarrow A$。取本原 $N$ 次单位根 $\zeta_N$，记 $L=\mathbb Q(\zeta_N)$。由 `cor.cyclotomic-galois-group`，$L/\mathbb Q$ 有限 Galois，且有同构
$$\theta:(\mathbb Z/N\mathbb Z)^\times\xrightarrow{\sim}\operatorname{Gal}(L/\mathbb Q),\qquad [a]\mapsto(\zeta_N\mapsto\zeta_N^a).$$
于是 $\pi=u\circ\theta^{-1}$ 是从该 Galois 群到 $A$ 的满同态。由 `prop.galois-quotient-realization`，所求子域为 $E=L^{\ker\pi}$。当 $N=1$ 时 $L=E=\mathbb Q$，涵盖平凡群。
