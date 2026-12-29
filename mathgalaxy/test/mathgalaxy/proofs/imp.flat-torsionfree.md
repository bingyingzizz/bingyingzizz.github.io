# 将底环上乘非零标量的单射与模张量
`imp.flat-torsionfree` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `def.torsion-free-module` 无挠模 + `def.int-domain` 整环 + `prop.tensor-unit` 张量积的左右单位同构 → `prop.flat-domain-torsionfree` 平坦模无挠

取非零的 $r\in R$。因为 $R$ 是整环，$\mu_r:R\to R$、$c\mapsto rc$ 是单射的模同态。$M$ 平坦，故
$$\mu_r\otimes1_M:R\otimes_R M\longrightarrow R\otimes_R M$$
仍是单射。

由 `prop.tensor-unit`，$c\otimes m\mapsto cm$ 给出从 $R\otimes_R M$ 到 $M$ 的同构。在这个同构下，$\mu_r\otimes1_M$ 把 $c\otimes m$ 送到 $rc\otimes m$，对应于把 $cm$ 送到 $r(cm)$。因此 $m\mapsto rm$ 是 $M$ 上的单射。由于 $r$ 是任意非零标量，$M$ 无挠。

> 平坦性在这里只用于一个主理想生成元给出的单射。
