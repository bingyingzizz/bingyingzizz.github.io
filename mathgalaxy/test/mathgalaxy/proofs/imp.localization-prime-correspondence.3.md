# 扩张与收缩的理想对应
`imp.localization-prime-correspondence` · 推出 · strong 边 · 根 `../`

`prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.ideal-extension-contraction` 理想的扩张与收缩 + `def.prime-ideal` 素理想 + `def.ring-localization` 交换环的局部化 + `def.ideal` 理想 → `thm.localization-prime-correspondence` 局部化中的理想与素理想

设 $Q$ 是 $S^{-1}R$ 的素理想，$\mathfrak q$ 为其收缩。$\mathfrak q$ 是理想，因为典范映射保加、保乘。它不含 $1$，否则 $1/1\in Q$。若 $ab\in\mathfrak q$，则 $(a/1)(b/1)\in Q$，故至少一个因子属于 $Q$，即 $a,b$ 至少一个属于 $\mathfrak q$。所以收缩是素理想。它与 $S$ 不交，否则 $Q$ 含单位。又因 $s/1$ 可逆，$a/s\in Q$ 当且仅当 $a/1\in Q$，故 $Q$ 是 $\mathfrak q$ 的扩张。

> 续见 proofs/imp.localization-prime-correspondence.4.md
