# 逐项分裂保证应用加法函子后仍可取长正合列
`imp.right-derived-zero-left-exact` · 推出 · strong 边 · 根 `../`

`prop.right-derived-construction` 右导出函子的良定义性 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `lem.injective-horseshoe` 内射马蹄引理 + `prop.additive-preserves-split` 加法函子保分裂列 + `thm.long-exact` 长正合列 + `prop.left-exact-criterion` 左正合性的判据 + `prop.injective-resolution-lift` 内射消解之间的提升 → `prop.right-derived-zero-left-exact` 零次右导出的左正合性

$$0\to R^0F(U)\to R^0F(V)\to R^0F(W).$$
原态射在内射消解之间的提升唯一到同伦，故这里的箭头就是原态射诱导的映射。若 $a,b$ 是两个平行态射的提升，则 $a+b$ 提升它们的和。由 $F$ 的加法性和上同调的加法性，$R^0F$ 保持加法。在阿贝尔范畴中，任意 $g:V\to T$ 都有先满后单分解，写成满态射 $V\to\operatorname{im}g$ 与单态射 $\operatorname{im}g\to T$。把后一单态

> 续见 proofs/imp.right-derived-zero-left-exact.3.md
