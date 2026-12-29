# 按局部紧群结构将高次消失归约到离散、紧及有限维三种情形
`imp.dual-tensor-pontryagin` · 推出 · strong 边 · 根 `../`

`prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom + `prop.rhom-compact-circle` 紧群到圆群及整数群的内部导出 Hom + `table.rhom-zrt` 整数群、实数群与圆群的导出 Hom + `prop.cond-torus-exact` 圆群的凝聚态短正合列 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `thm.lc-structure` 局部紧阿贝尔群结构定理 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.cohomological-functor-sequence` 三角的长正合列 + `prop.continuous-hom-condensed` 连续同态与内部 Hom → `prop.dual-rhom-characterization` Pontryagin 对偶的导出 Hom 刻画

`prop.exact-sequence-topo-ab` 得凝聚态短正合列。取内部导出 Hom 得三角
$$R(D)\to R(M)\to R(V\oplus K)\to R(D)[1].$$
由 `prop.cohomological-functor-sequence`，每个非零次数上中项的上同调夹在两个零群之间，故为零。

> 续见 proofs/imp.dual-tensor-pontryagin.6.md
