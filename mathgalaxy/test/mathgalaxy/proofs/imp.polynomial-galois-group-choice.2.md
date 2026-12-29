# 由分裂域同构诱导群同构并比较根的编号
`imp.polynomial-galois-group-choice` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `thm.splitting-field-unique` 分裂域的唯一性 + `def.galois-group` Galois 群 + `def.inner-automorphism` 内自同构 + `def.group-hom` 群同态 → `prop.polynomial-galois-group-choice` 多项式的 Galois 群与分裂域的选择

由于 $u$ 固定多项式的每个系数，它把根集双射到另一根集。设编号的对应为置换 $p$，即 $u(\alpha_i)=\alpha'_{p(i)}$。若 $\sigma$ 对编号的置换为 $s$，则 $u\sigma u^{-1}$ 把 $\alpha'_{p(i)}$ 送到 $\alpha'_{p(s(i))}$，所以新置换为 $psp^{-1}$。群同构是满射，故两个置换子群互相共轭。非零常数的根集为空，两边的置换群均平凡。
