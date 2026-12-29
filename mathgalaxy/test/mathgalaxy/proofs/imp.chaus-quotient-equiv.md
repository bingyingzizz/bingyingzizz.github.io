# 商映射是核对的余等化子；满态射用 $[0,1]$ 与 Urysohn 函数检验
`imp.chaus-quotient-equiv` · 推出 · strong 边 · 根 `../`

`prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.regular-epi` 正则满态射 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.open-or-closed-surjection-quotient` 开或闭的连续满射是商映射 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 → `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法

**(1) $\implies$ (2)。** 设 $\pi:S\to T$ 是商映射（从而满）。由 `prop.chaus-limits`，纤维积 $S\times_TS=\{(s,s'):\pi s=\pi s'\}$ 是紧 Hausdorff 空间，它的两个投影 $p_1,p_2:S\times_TS\rightrightarrows S$ 是 $\mathbf{CHaus}$ 的态射，且 $\pi p_1=\pi p_2$。设 $g:S\to Z$（$Z\in\mathbf{CHaus}$）满足 $gp_1=gp_2$，则 $g$ 在 $\pi$ 的纤维上为常值，所以有唯一的集合映射 $\bar g:T\to Z$ 使 $\bar g\pi=g$。因 

> 续见 proofs/imp.chaus-quotient-equiv.2.md
