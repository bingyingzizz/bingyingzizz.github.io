# 指数律比较两种映射群
`imp.continuous-hom-condensed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `lem.yoneda` 米田引理 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.internal-hom` 内 Hom + `thm.top-cond-adjoint` Top 与 Cond 的伴随 + `prop.projection-formula-cond` 投影公式 + `thm.quotient-product` 商映射与局部紧空间作积 + `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构 → `prop.continuous-hom-condensed` 连续同态与内部 Hom

成 $C(M,N)\to C(T,N)$ 连续，因为沿 $g$ 与紧 Hausdorff 测试映射的复合仍是测试映射。评价映射 $C(T,N)\times T\to N$ 连续。事实上，若 $h(t)\in U$ 且 $U$ 开，由紧 Hausdorff 空间的正规性可取 $t$ 的闭邻域 $K\subset h^{-1}(U)$。将映射限制在把 $K$ 送入 $U$ 的紧开邻域内，点限制在 $K$ 内部，评价值便落在 $U$ 中，所以 $(s,t)\mapsto f(s)(g(t))$ 连续。$M$ 的拓扑由这些 $g$ 终生成；和局部紧 Hausdorff 空间 

> 续见 proofs/imp.continuous-hom-condensed.5.md
