# 连续系数线性方程组的整体解　`lem.linear-ode-system`
连续系数线性常微分方程组的初值问题
layer 32 · 引理 · 多元微分 · 数学分析
[在星图里打开](../#n=lem.linear-ode-system)　·　[节点索引](../index.md)

设 $I\subseteq\mathbb R$ 是有非空内部的区间，矩阵函数 $A:I\to M_n(\mathbb R)$ 连续。给定 $s_0\in I$ 和 $n\times m$ 实矩阵 $X_0$，存在唯一的 $C^1$ 矩阵函数 $X$ 在整个 $I$ 上满足
$$X'=AX,\qquad X(s_0)=X_0.$$
在属于 $I$ 的端点处取单侧导数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.linear-ode-system.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./lem.linear-ode-system.5.md)

refs: M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976), §1-5, pp. 19–21（曲线基本定理中的应用背景，连续系数的整体存在唯一性在此直接证明）

> 说明见 `notes/lem.linear-ode-system.md`

引用：`lem.linear-ode-system`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
