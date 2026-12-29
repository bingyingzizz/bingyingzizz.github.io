# 简单多边形的对角线　`lem.polygon-diagonal`
$n \ge 4$ 的简单多边形必有一条对角线
layer 21 · 引理 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=lem.polygon-diagonal)　·　[节点索引](../index.md)

设 $P=v_0v_1\cdots v_{n-1}$ 是简单闭多边形。选取坐标使各顶点高度互异。对不在 $P$ 上且高度不同于各顶点的点，向左作水平射线，记与 $P$ 的交点数模 $2$ 为 $\Phi$。在其余补集点以邻近高度的值延拓。令 $K=P\cup\{\Phi=1\}$。

若 $n\ge4$，则存在两个不相邻顶点 $v_i,v_j$，使闭线段 $[v_i,v_j]$ 与 $P$ 的交恰为两个端点，且开线段 $(v_i,v_j)$ 位于 $\operatorname{int}K$。称这样的线段为内对角线。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.polygon-diagonal.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.polygon-diagonal.3.md)

refs: O'Rourke, Computational Geometry in C, 2nd ed., §1.2（内对角线）

> 说明见 `notes/lem.polygon-diagonal.md`

引用：`lem.polygon-diagonal`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
