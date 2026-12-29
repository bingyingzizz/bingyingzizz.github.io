# 指数律比较两种映射群
`imp.continuous-hom-condensed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `lem.yoneda` 米田引理 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.internal-hom` 内 Hom + `thm.top-cond-adjoint` Top 与 Cond 的伴随 + `prop.projection-formula-cond` 投影公式 + `thm.quotient-product` 商映射与局部紧空间作积 + `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构 → `prop.continuous-hom-condensed` 连续同态与内部 Hom

对界内测试空间 $S$，由米田引理及内部 Hom 的定义，内部阿贝尔群 Hom 的截面是凝聚态集态射 $\underline S\times\underline M\to\underline N$，要求对每个参数保持阿贝尔群结构。由 `thm.top-cond-adjoint`、`prop.projection-formula-cond` 与 $k_\kappa M=M$，这些等价于连续映射 $F:S\times M\to N$，且每个 $F(s,-)$ 为同态。

> 续见 proofs/imp.continuous-hom-condensed.3.md
