# 取不交邻域构造商图卡
`imp.free-proper-quotient-manifold` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `def.smooth-manifold` 光滑流形 + `def.topological-manifold` 拓扑流形 + `def.manifold-chart` 图卡 → `lem.free-proper-quotient-manifold` 有限群自由光滑作用的商流形

**开邻域**：对每个 $x\in M$，按 `def.group-action`，因 $\Gamma$ 有限且作用自由，对每个 $g\ne e$ 有 $gx\ne x$。由 `def.topological-manifold` 知 $M$ 为 Hausdorff 空间，取 $x$ 与 $gx$ 的不交开邻域 $P_g,Q_g$。令 $U$ 为有限个开集 $P_g\cap g^{-1}Q_g$（$g\ne e$）之交，群平凡时取 $U=M$。则 $x\in U$，且 $gU\subseteq Q_g$ 与 $U\subseteq P_g$ 不交，故 $gU\cap U=\emptyset$（$g\ne e$）。这就是真不连续性。

> 续见 proofs/imp.free-proper-quotient-manifold.2.md
