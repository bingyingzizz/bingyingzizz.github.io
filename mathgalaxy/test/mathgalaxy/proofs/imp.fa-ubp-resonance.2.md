# 证明每个阈值对应的开集都稠密
`imp.fa-ubp-resonance` · 推出 · strong 边 · 根 `../`

`thm.baire` Baire 纲定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 + `def.g-delta` Gδ 集与 Fσ 集 + `def.nowhere-dense` 无处稠密 + `def.meager-set` 第一纲 / 第二纲 + `def.residual-set` 剩余集 → `cor.ubp-resonance` 共振集是稠密 Gδ 集

若某个 $\Omega_k$ 不稠密，则有开球 $B(x_0,r)$ 与它不交。对任意单位向量 $v$，球内两点 $x_0$ 与 $x_0+(r/2)v$ 对每个 $n$ 都满足
$$\frac r2\|u_nv\|\le\|u_n(x_0+(r/2)v)\|+\|u_nx_0\|\le2k.$$
范数无界排除了 $E=\{0\}$。由算子范数的单位球面公式，对单位向量取上确界，得所有 $\|u_n\|\le4k/r$，矛盾。

> 续见 proofs/imp.fa-ubp-resonance.3.md
