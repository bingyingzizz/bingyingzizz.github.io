# Euler 定理：有限群幂恒等式在单位群上的特例
`imp.nt-lagrange-euler` · 推出 · strong 边 · 根 `../`

`prop.finite-group-power-order` 有限群元素的阶整除群阶 + `prop.zmodn-units` 剩余类环的单位群 + `def.congruence` 同余 + `def.zmodn` 剩余类环 → `thm.euler-theorem` Euler 定理

由 `prop.zmodn-units`，单位群 $G=(\mathbb Z/n\mathbb Z)^{\times}$ 的阶为 $\varphi(n)$，且 $[a]\in G$。模 $1$ 时该群为平凡群。
  
由 `prop.finite-group-power-order`，$[a]^{|G|}=1$。换回同余语言：
$$a^{\varphi(n)}\equiv1\pmod n.$$

> 一般有限群的幂恒等式应用于模 n 的单位群，再译回同余语言。
