# 证明每个阈值对应的开集都稠密
`imp.fa-ubp-resonance` · 推出 · strong 边 · 根 `../`

`thm.baire` Baire 纲定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 + `def.g-delta` Gδ 集与 Fσ 集 + `def.nowhere-dense` 无处稠密 + `def.meager-set` 第一纲 / 第二纲 + `def.residual-set` 剩余集 → `cor.ubp-resonance` 共振集是稠密 Gδ 集

对每个正整数 $k$，令
$$\Omega_k=\bigcup_{n\ge1}\{x\in E:\|u_nx\|>k\}.$$
有界线性算子连续，故每个 $u_n$ 连续。由范数的三角不等式，$|\|y\|-\|z\||\le\|y-z\|$，故范数连续。因此各 $\Omega_k$ 开，而 $R=\bigcap_{k\ge1}\Omega_k$ 是可数个开集的交，即 $G_\delta$ 集。

> 续见 proofs/imp.fa-ubp-resonance.2.md
