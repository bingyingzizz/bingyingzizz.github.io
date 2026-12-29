# 构造到逆极限的同构
`imp.p-adic-integers-inverse-limit` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-compact` p 进整数环紧致 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `def.p-adic-integers` p 进整数环 + `def.product-topology` 积拓扑 → `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限

按 `prop.p-adic-integer-ball`，$\theta_n$ 的每条纤维都是闭球 $a+p^n\mathbb Z_p$。它的补集是其余有限多个闭球的并，故它也开。由于每个因子离散，各坐标映射都连续。按 `def.product-topology`，积拓扑的基本开集只限制有限多个坐标，原像是有限个开集的交。取逆极限的子空间拓扑后，$\theta$ 仍连续。

> 续见 proofs/imp.p-adic-integers-inverse-limit.3.md
