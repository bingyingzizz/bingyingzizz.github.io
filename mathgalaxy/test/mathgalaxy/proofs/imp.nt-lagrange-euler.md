# Euler 定理：Lagrange 定理在单位群上的特例
`imp.nt-lagrange-euler` · 推出 · strong 边 · 根 `../`

`thm.lagrange` Lagrange 定理 + `prop.zmodn-units` 剩余类环的单位群 + `prop.cyclic-model` 循环子群与元素的阶 + `def.congruence` 同余 + `def.zmodn` 剩余类环 → `thm.euler-theorem` Euler 定理

由 `prop.zmodn-units`，单位群 $G=(\mathbb Z/n\mathbb Z)^{\times}$ 的阶为 $\varphi(n)$，且 $[a]\in G$。



对任意 $[a] \in G$，考虑由 $[a]$ 生成的循环子群 $H = \langle [a] \rangle$。由 Lagrange 定理，$|H| \mid |G|$，即 $|G| = |H| \cdot m$。



而 $[a]^{|H|} = 1$（循环群的阶就是元素的阶），故 $[a]^{|G|} = ([a]^{|H|})^{m} = 1$。换回同余语言：$a^{\varphi(n)} \equiv 1 \pmod n$。

> 这条证明里只有一步是群论（Lagrange 定理给出 $|H|\mid|G|$），其余都是同余语言的翻译；显式写出 $H=\langle[a]\rangle$ 只是把这一步落成子群的形式。
