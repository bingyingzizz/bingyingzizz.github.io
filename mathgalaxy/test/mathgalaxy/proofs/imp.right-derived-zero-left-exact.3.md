# 逐项分裂保证应用加法函子后仍可取长正合列
`imp.right-derived-zero-left-exact` · 推出 · strong 边 · 根 `../`

`prop.right-derived-construction` 右导出函子的良定义性 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `lem.injective-horseshoe` 内射马蹄引理 + `prop.additive-preserves-split` 加法函子保分裂列 + `thm.long-exact` 长正合列 + `prop.left-exact-criterion` 左正合性的判据 + `prop.injective-resolution-lift` 内射消解之间的提升 → `prop.right-derived-zero-left-exact` 零次右导出的左正合性

射补成以它的余核结尾的短正合列，可知它经 $R^0F$ 后仍单。再对 $0\to\ker g\to V\to\operatorname{im}g\to0$ 应用上述结论，得 $R^0F(\ker g)$ 是 $R^0F(V)\to R^0F(\operatorname{im}g)$ 的核。后接单态射不改变核，所以它也是 $R^0F(g)$ 的核。因此 $R^0F$ 保持核，由左正合性的判据知它左正合。
