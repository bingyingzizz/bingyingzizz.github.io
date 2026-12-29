# 在 Stonean 测试空间上计算内部导出 Hom
`imp.rhom-zs-chaus` · 推出 · strong 边 · 根 `../`

`cor.ext-cond-set-section` Ext 的截面公式 + `thm.real-banach-chaus-acyclic` 实 Banach 在紧 Hausdorff 上零调 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 → `ex.chaus-banach-rhom` 紧空间对实 Banach 空间的导出 Hom

零次截面为 $C(S\times T,N)$，自然同构于 $C(T,C(S,N))$。事实上，联合连续的函数在固定 $t$ 附近对 $s$ 一致连续地依赖 $t$：对给定 $\varepsilon>0$，在每个 $(s,t)$ 处取积邻域使函数振幅小于 $\varepsilon/2$，由 $S$ 紧取有限子覆盖，并将对应的 $t$ 的邻域取交，即得上确界范数下的连续性。反向由求值连续性得到，因为改变函数引起的误差不超过两函数之差的上确界范数。于是零次内 Hom 自然同构于 $\underline{C(S,N)}$。导出对象没有负次上同调，由截断即得结

> 续见 proofs/imp.rhom-zs-chaus.3.md
