# 取最低顶点，看三角形 $vab$ 内部的顶点，选离 $ab$ 最远者
`imp.polygon-diagonal` · 推出 · strong 边 · 根 `../`

`def.jordan-curve` Jordan 曲线 + `def.convex-set` 凸集 → `lem.polygon-diagonal` 简单多边形的对角线

**基本事实（来自内部的奇偶定义）。** 先旋转坐标轴使所有顶点高度互异。对边界外的点，在非顶点高度数水平向左射线与各边的交点，奇数表示内部。这个奇偶值就是 $\Phi$，它在边界之外局部不变：经过顶点高度时，若顶点在射线左方，则两条邻边贡献从零变二、从二变零或始终为一；若在右方则无影响。故在顶点高度也由邻近高度一致确定，且跨过边的内点时奇偶翻转。于是 $\{\Phi=1\}$ 与 $\{\Phi=0\}$ 都开，前者包含于 $\operatorname{int}K$，后者是 $K$ 的补集。因此 (F1) 若凸集 $C$ 与 $P$ 不交，则 $C\subseteq\operatorname{int}K$ 或 $C\cap K=\emptyset$，因为 $\Phi$ 沿 $C$ 中任意两点之间的线段局部不变，故为常值。(F2) 在唯一的最低顶点 $v$ 处，内

> 续见 proofs/imp.polygon-diagonal.3.md
