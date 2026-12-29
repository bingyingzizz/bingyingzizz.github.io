# 以去心圆盘上的同伦比较换图和包含
`imp.biholomorphic-orientation` · 推出 · strong 边 · 根 `../`

`def.biholomorphic` 双全纯映射 + `def.topological-orientability` 拓扑可定向性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 → `lem.biholomorphic-orientation` 双全纯换图保持局部定向

**换图保向。** 由上式 $a\ne0$。在换图的定义域内取以零为心的充分小的开圆盘 $D$，使 $0\ne z\in D$ 时 $|f(z)-az|<|a||z|$。对这些非零点，$az+t(f(z)-az)$ 在 $0\le t\le1$ 时不为零。再沿非零复数中的道路把乘数 $a$ 变到一。由 `thm.homotopy-invariance`，$f$ 与包含映射从 $D\setminus\{0\}$ 到 $A$ 诱导相同的一阶同调映射。

> 续见 proofs/imp.biholomorphic-orientation.3.md
