# 凸组合　`def.convex-combination`
凸组合：系数非负且和为 1 的有限线性组合
layer 9 · 定义 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=def.convex-combination)　·　[节点索引](../index.md)

设 $V$ 是实向量空间，$n\ge1$，$x_1,\ldots,x_n\in V$。取实数 $\lambda_i\ge0$ 满足 $\sum_{i=1}^n\lambda_i=1$。称下式为这些点的一个**凸组合**。

$$\sum_{i=1}^n\lambda_i x_i.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.vector-space`](../nodes/def.vector-space.md) 向量空间：用到了定义 向量空间　[proofs/e171.definition.md](../proofs/e171.definition.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.convex-combination.2.md)

refs: John A. Gubner, ECE 735 Course Notes (2020), §2.5, p. 20, Closure under n-term Convex Combinations

## 说明
取两个权重 $1-t,t$，其中 $0\le t\le1$，所得的点恰好遍历两点间的线段。凸组合只含有限项，无须给向量空间指定拓扑。

引用：`def.convex-combination`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
