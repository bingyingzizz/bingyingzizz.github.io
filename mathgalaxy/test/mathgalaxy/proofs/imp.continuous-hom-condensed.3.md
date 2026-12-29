# 指数律比较两种映射群
`imp.continuous-hom-condensed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `lem.yoneda` 米田引理 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.internal-hom` 内 Hom + `thm.top-cond-adjoint` Top 与 Cond 的伴随 + `prop.projection-formula-cond` 投影公式 + `thm.quotient-product` 商映射与局部紧空间作积 + `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构 → `prop.continuous-hom-condensed` 连续同态与内部 Hom

其转置 $s\mapsto F(s,-)$ 连续到紧开函数空间：对 `def.compact-open-topology` 中的子基条件，取紧 Hausdorff 空间到 $M$ 的连续映射的像为所检验的紧集，固定满足条件的参数。由联合连续性，在该参数和紧集中每点处可取映入指定开集的积开邻域。取第二因子的有限子覆盖，交对应的参数邻域即可。反之，设 $f:S\to C_{\mathbb Z}(M,N)$ 连续。对每个连续 $g:T\to M$（$T$ 界内紧 Hausdorff），预合

> 续见 proofs/imp.continuous-hom-condensed.4.md
