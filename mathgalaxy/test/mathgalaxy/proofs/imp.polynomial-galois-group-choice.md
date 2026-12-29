# 由分裂域同构诱导群同构并比较根的编号
`imp.polynomial-galois-group-choice` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `thm.splitting-field-unique` 分裂域的唯一性 + `def.galois-group` Galois 群 + `def.inner-automorphism` 内自同构 + `def.group-hom` 群同态 → `prop.polynomial-galois-group-choice` 多项式的 Galois 群与分裂域的选择

由分裂域的存在性和分裂域的唯一性，分裂域存在，且恒等映射 $\mathrm{id}_F$ 可延拓为域同构 $u:K\to K'$。对每个固定 $F$ 的自同构 $\sigma$，复合 $u\sigma u^{-1}$ 也固定 $F$。因为
$$u(\sigma\tau)u^{-1}=(u\sigma u^{-1})(u\tau u^{-1}),$$
这给出群同态。把 $u$ 换成 $u^{-1}$ 得到逆映射。若另取 $v$，则 $v u^{-1}$ 是 $K'$ 的固定 $F$ 的自同构，由 $v$ 得到的映射就是在原映射后复合由 $v u^{-1}$ 定义的内自同构。

> 续见 proofs/imp.polynomial-galois-group-choice.2.md
