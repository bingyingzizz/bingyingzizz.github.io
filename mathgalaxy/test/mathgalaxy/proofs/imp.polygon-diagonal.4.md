# 取最低顶点，看三角形 $vab$ 内部的顶点，选离 $ab$ 最远者
`imp.polygon-diagonal` · 推出 · strong 边 · 根 `../`

`def.jordan-curve` Jordan 曲线 + `def.convex-set` 凸集 → `lem.polygon-diagonal` 简单多边形的对角线

**情形 1：闭三角形 $vab$ 中除 $v,a,b$ 外没有顶点。** 开三角形 $\Delta$ 内没有 $P$ 的点：除两条侧边外，若一条边遇到开三角形，取它与闭三角形交出的线段。线段两端只能在底边 $[a,b]$ 上，因为内部无顶点，而两条侧边只允许在 $a,b$ 处接触。于是整段都在底边上，矛盾。开三角形 $\Delta$ 是凸集，由 (F1)、(F2)，$\Delta\subseteq\operatorname{int}K$。若一条边遇到 $(a,b)$，横穿会进入开三角形，沿底边重合则要么在 $(a,b)$ 有端点，要么包含整个底边。前者与假设矛盾，后者由简单性迫使 $a,b$ 相邻，与 $n\ge4$ 矛盾。所以 $(a,b)$ 上每一点都不在 $P$ 上，又是 $\Delta$ 中点列的极限，由 $\Phi$ 局部不变，该点处仍有 $\Phi=1$，故属于 $\operatorname{int}K$。$n\ge4$

> 续见 proofs/imp.polygon-diagonal.5.md
