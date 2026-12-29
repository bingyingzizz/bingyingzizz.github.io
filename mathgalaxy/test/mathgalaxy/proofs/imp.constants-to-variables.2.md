# 先避开重名变元，再把整个推导中的常元换回
`imp.constants-to-variables` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.substitution` 代入 → `lem.constants-to-variables` 新常元换为变元

**避开重名。** 给 $V_0$ 的每个变元指定一个互不相同的新变元，它们不在 $d$、各 $\gamma_i$ 和 $\varphi$ 中出现，也不属于 $V_0$。把 $d$ 中属于 $V_0$ 的变元一律换成对应的新变元，得到 $d'$。这一换名在 $d$ 出现的全部变元上是单射，因此保持自由出现与约束出现，也与代入相容。它把逻辑公理变成同类公理，保持两条规则及推广规则的自由变元条件，也把仅差约束变元改名的公式变成仅差约束变元改名的公式，所以 $d'$ 仍是推导。$V$ 中的变元在 $\gamma_i^c$ 和 $\varphi^c$ 中没有自由出现，因此这些公式至多改变约束变元的名称，仍视为原来的公式。

> 续见 proofs/imp.constants-to-variables.3.md
