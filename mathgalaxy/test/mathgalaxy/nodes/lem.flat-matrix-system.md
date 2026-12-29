# 平坦矩阵方程的整体解　`lem.flat-matrix-system`
单连通平面域上平坦矩阵方程的初值问题
layer 32 · 引理 · 曲面论 · 微分几何
[在星图里打开](../#n=lem.flat-matrix-system)　·　[节点索引](../index.md)

设 $U\subseteq\mathbb R^2$ 为单连通开集，$B_1,B_2:U\to M_m(\mathbb R)$ 为 $C^1$ 矩阵场，满足
$$\partial_1B_2-\partial_2B_1+B_1B_2-B_2B_1=0.$$
给定 $a\in U$ 和任意实 $r\times m$ 矩阵 $F_0$，存在唯一的 $C^2$ 矩阵场 $F$ 满足
$$F(a)=F_0,\qquad \partial_iF=FB_i\quad(i=1,2).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.flat-matrix-system.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./lem.flat-matrix-system.5.md)

refs: P. Petersen, Classical Differential Geometry, UCLA DiffGeo.pdf, §6.3, Theorem 6.3.3, pp. 170–172（曲面重建的应用背景，矩阵系统与整体延拓在此直接证明）

## 说明
初值不必是方阵或可逆矩阵。`thm.fundamental-theorem-surfaces` 用前三列记录标架、第四列记录位置，所求矩阵为三行四列。

引用：`lem.flat-matrix-system`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
