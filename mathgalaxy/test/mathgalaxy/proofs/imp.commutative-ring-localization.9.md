# 构造分式等价类并验证泛性质
`imp.commutative-ring-localization` · 推出 · strong 边 · 根 `../`

`def.ring-localization` 交换环的局部化 + `def.ring` 环 + `def.ring-hom` 环同态 + `def.equivalence-relation` 等价关系 + `def.multiplicative-subset` 乘性子集 → `prop.commutative-ring-localization` 环局部化的良定义与泛性质

所有分式都相等；又因 $f(0)=0$ 必须可逆，目标环也只能是零环。

> 设 $R$ 为有单位元的交换环，$S$ 是乘性子集。由 $\exists u\in S,\ u(ta-sb)=0$ 定义的分式关系是等价关系。和 $(at+bs)/(st)$ 与积 $ab/(st)$ 良定义，使 $S^{-1}R$ 成为交换环。它为零环当且仅当 $0\in S$。映射 $\iota(a)=a/1$ 保持运算和单位元，并使每个 $s\in S$ 的像 $\iota(s)$ 可逆，逆为 $1/s$。对任意将 $S$ 映入可逆元的保幺环同态 $f:R\to T$，其中 $T$ 为交换环且允许零环，存在唯一保幺环同态 $g:S^{-1}R\to T$ 满足 $g\circ\iota=f$，即 $g(a/s)=f(a)f(s)^{-1}$。
