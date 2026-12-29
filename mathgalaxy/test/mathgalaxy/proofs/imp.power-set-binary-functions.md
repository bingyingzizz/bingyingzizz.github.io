# 由取值为一的点恢复子集
`imp.power-set-binary-functions` · 推出 · strong 边 · 根 `../`

`def.power-set` 幂集 𝒫(X) + `def.preimage` 像与原像 + `thm.product` 笛卡尔积存在 + `ax.sep` 分离公理模式 + `thm.arbitrary-product` 任意族笛卡尔积存在 + `prop.bijection-inverse` 双射与双侧逆 → `prop.power-set-binary-functions` 子集与二值映射的对应

**二值映射组成集合。** 在 `thm.arbitrary-product` 中对每个 $x\in X$ 取 $A_x=\{0,1\}$，所得的积就是 $\{0,1\}^X$。当 $X=\emptyset$ 时，两者都只含空函数。

**$\chi_S$ 是映射。** 由 `thm.product`，$X\times\{0,1\}$ 是集合。用分离公理模式从中取出满足
$$(x\in S\wedge i=1)\vee(x\notin S\wedge i=0)$$
的全体有序对 $(x,i)$。每个 $x\in X$ 恰满足 $x\in S$ 与 $x\notin S$ 之一，因此恰对应一个 $i$。这就是 $\chi_S$ 的图像。

**两个对应互逆。** 按幂集的定义，$S\in\mathcal P(X)$ 就是 $S\subseteq X$。因 $0\ne1$，$\chi_S(x)=1$ 当且仅当 $x\in S$，故 $\chi_S^{-1}(\{1\})=S$。

> 续见 proofs/imp.power-set-binary-functions.2.md
