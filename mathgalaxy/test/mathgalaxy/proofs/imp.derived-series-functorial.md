# 比较生成元，再逐项应用换位子群的同态取像公式
`imp.derived-series-functorial` · 推出 · strong 边 · 根 `../`

`def.derived-series` 导出列 + `def.commutator-subgroup` 换位子群 + `def.group-hom` 群同态 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.induction` 归纳原理与递推定义 + `def.inner-automorphism` 内自同构 → `prop.derived-series-functorial` 导出列与群同态

首先对 $K\le G$，任意 $x,y\in K$ 的交换子也是 $G$ 中的交换子，故 $[K,K]\le[G,G]$。反复应用此包含关系，对 $k$ 归纳得 $K^{(k)}\le G^{(k)}$。

对于群同态 $f:G\to H$，由 $f(x^{-1})=f(x)^{-1}$ 有

$$f([x,y])=[f(x),f(y)].$$

任意生成子群的元素都是生成元及其逆的有限乘积；同态保持这种乘积与逆，所以将生成子群映成像生成元生成的子群。因此对任意 $K\le G$，有

$$f([K,K])=[f(K),f(K)].$$

> 续见 proofs/imp.derived-series-functorial.2.md
