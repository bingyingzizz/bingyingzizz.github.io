# 构造到逆极限的同构
`imp.p-adic-integers-inverse-limit` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-compact` p 进整数环紧致 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `def.p-adic-integers` p 进整数环 + `def.product-topology` 积拓扑 → `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限

**双射。** 若 $\theta(x)=0$，则对一切 $n$ 有 $|x|_p\le p^{-n}$，故 $x=0$。反过来，给定相容族 $(a_n)_n$。每个 $C_n=\theta_n^{-1}(\{a_n\})$ 非空且闭，相容性给出 $C_{n+1}\subseteq C_n$。若交为空，各补集便覆盖 $\mathbb Z_p$。由 `thm.p-adic-compact` 可取有限子覆盖，这会使其中最大指标对应的 $C_n$ 为空，矛盾。交中的点即为所求原像。

> 续见 proofs/imp.p-adic-integers-inverse-limit.4.md
