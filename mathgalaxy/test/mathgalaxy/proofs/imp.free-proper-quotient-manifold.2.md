# 取不交邻域构造商图卡
`imp.free-proper-quotient-manifold` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `def.smooth-manifold` 光滑流形 + `def.topological-manifold` 拓扑流形 + `def.manifold-chart` 图卡 → `lem.free-proper-quotient-manifold` 有限群自由光滑作用的商流形

**局部单射与开映射**：若 $u,v\in U$ 且 $\pi(u)=\pi(v)$，则 $v=gu$，故 $u\in U\cap g^{-1}U$；由 $gU\cap U=\emptyset$（$g\ne e$）得 $g=e$，$u=v$。所以 $\pi|_{U}$ 是单射；每个群元的作用都有连续的逆，因而开集的饱和是它在各群元下的开像之并，仍然开。由商拓扑定义，商映射是开映射，故 $\pi|_{U}:U\to\pi(U)$ 是同胚。

> 续见 proofs/imp.free-proper-quotient-manifold.3.md
