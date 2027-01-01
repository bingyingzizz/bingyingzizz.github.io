# 取不交邻域构造商图卡
`imp.free-proper-quotient-manifold` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `def.smooth-manifold` 光滑流形 + `def.topological-manifold` 拓扑流形 + `def.manifold-chart` 图卡 → `lem.free-proper-quotient-manifold` 有限群自由光滑作用的商流形

**拓扑条件**：$M/\Gamma$ 由第二可数空间 $M$ 经连续开满射得到，故可数基的像给出可数基；对不同轨道的代表元 $x,y$，为每个 $g$ 取 $gx,y$ 的不交开邻域 $U_g,V_g$。置 $U=\bigcap_g g^{-1}U_g$，$V=\bigcap_g V_g$。群有限，故二者开，且所有 $gU$ 都与 $V$ 不交。于是 $\pi(U),\pi(V)$ 是不交开邻域，故 $M/\Gamma$ Hausdorff。

**唯一性**：若两种光滑结构都使 $\pi$ 为局部微分同胚，则恒等映射在这两种结构下都是局部微分同胚，从而是微分同胚，两种结构相同。

∎
