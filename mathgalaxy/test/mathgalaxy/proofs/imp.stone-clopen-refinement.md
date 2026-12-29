# 取投射的纤维作闭开基，再把有限子覆盖不交化
`imp.stone-clopen-refinement` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.clopen` 闭开集 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.profinite` 投射有限空间 + `def.product-topology` 积拓扑 + `def.compact` 紧 → `prop.stone-clopen-refinement` Stone 空间的闭开加细

**闭开基。** 由 `thm.stone-profinite`，写 $S=\varprojlim_{i\in I}S_i$，其中 $I$ 有向，各 $S_i$ 有限离散，$\pi_i:S\to S_i$ 是投影。设 $s\in U$ 且 $U$ 开。由积拓扑的定义，存在有限指标集 $T\subseteq I$，使每个满足 $\pi_i(t)=\pi_i(s)$（$i\in T$）的 $t\in S$ 都在 $U$ 中。取 $j$ 为 $T$ 的一个上界。转移映射把第 $j$ 个坐标送到 $T$ 中各坐标，所以
$$s\in\pi_j^{-1}(\pi_j(s))\subseteq U.$$
单点集在 $S_j$ 中闭开，因此这些纤维都是闭开集，构成 $S$ 的拓扑基。

> 续见 proofs/imp.stone-clopen-refinement.2.md
