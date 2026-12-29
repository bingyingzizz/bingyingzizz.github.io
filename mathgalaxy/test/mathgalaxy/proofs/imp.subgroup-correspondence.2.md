# 像与原像给出互逆对应
`imp.subgroup-correspondence` · 推出 · strong 边 · 根 `../`

`prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.subgroup-test` 子群判据 + `def.normal-subgroup` 正规子群 + `def.preimage` 像与原像 → `thm.subgroup-correspondence` 子群对应定理

$\pi(g)\in\pi(H)$，则存在 $h\in H$ 使 $\pi(g)=\pi(h)$，故 $h^{-1}g\in N$，从而 $g\in hN\subseteq H$，故 $\pi^{-1}(\pi(H))=H$。所以两映射互逆，且都保持包含。

> 续见 proofs/imp.subgroup-correspondence.3.md
