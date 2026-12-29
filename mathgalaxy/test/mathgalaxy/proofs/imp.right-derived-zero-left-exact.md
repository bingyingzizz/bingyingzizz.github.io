# 逐项分裂保证应用加法函子后仍可取长正合列
`imp.right-derived-zero-left-exact` · 推出 · strong 边 · 根 `../`

`prop.right-derived-construction` 右导出函子的良定义性 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `lem.injective-horseshoe` 内射马蹄引理 + `prop.additive-preserves-split` 加法函子保分裂列 + `thm.long-exact` 长正合列 + `prop.left-exact-criterion` 左正合性的判据 + `prop.injective-resolution-lift` 内射消解之间的提升 → `prop.right-derived-zero-left-exact` 零次右导出的左正合性

将对象 $M$ 嵌入内射对象，再把余核嵌入内射对象，依次得到从零次开始的内射消解 $M\to I^\bullet$。内射代表的选择不影响计算，$R^nF(M)$ 可用 $H^n(FI^\bullet)$ 计算，故负次皆为零。对短正合列 $0\to U\to V\to W\to0$，用内射马蹄引理构造逐项分裂的消解列。加法函子保持分裂正合列，故施以 $F$ 后仍逐项正合。由上同调长正合列得到


> 续见 proofs/imp.right-derived-zero-left-exact.2.md
