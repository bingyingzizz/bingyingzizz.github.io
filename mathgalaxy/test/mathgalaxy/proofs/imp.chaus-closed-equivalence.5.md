# 先分离等价类，再把开邻域缩为饱和开集
`imp.chaus-closed-equivalence` · 推出 · strong 边 · 根 `../`

`def.effective-equivalence` 有效等价关系 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 → `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商

**余等化子与拉回。** 给定紧 Hausdorff 空间 $Z$ 及连续映射 $g:S\to Z$，条件 $gp_1=gp_2$ 等价于 $g$ 在每个等价类上为常值。因此 $h([s])=g(s)$ 良定义，且因 $q$ 满射，这是满足 $hq=g$ 的唯一函数。由 `prop.quotient-continuity`，$h$ 连续。由 `prop.chaus-limits`，核对在 $S\times S$ 中取子空间拓扑，正是 $R$。沿 $T\to Q$ 拉回后

> 续见 proofs/imp.chaus-closed-equivalence.6.md
