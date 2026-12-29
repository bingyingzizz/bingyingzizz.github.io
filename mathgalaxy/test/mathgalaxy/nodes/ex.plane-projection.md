# 到坐标平面的投影　`ex.plane-projection`
到坐标平面的正交投影 $P^2=P=P^{\mathsf T}$
layer 24 · 例 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=ex.plane-projection)　·　[节点索引](../index.md)

所属主题 · [正交投影](./def.orthogonal-projection.md)

在 $\mathbb{R}^{3}$（标准内积）里取子空间 $W = \{\, (x, y, 0) \,\}$。到 $W$ 的正交投影是

$$P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.orthogonal-projection`](../nodes/def.orthogonal-projection.md) 正交投影 + [`def.orthogonal-complement`](../nodes/def.orthogonal-complement.md) 正交补：把向量分成平面分量与垂直分量　[proofs/imp.plane-projection.md](../proofs/imp.plane-projection.md)

refs: Strang, Linear Algebra and Its Applications, §4.2

- …另有入边，续页见 [第 2 页](./ex.plane-projection.2.md)

## 说明
矩阵的对角元只有 $0,1$，故 $P^2=P$，且 $P^{\mathsf T}=P$。这正是 `prop.orthogonal-projection-criterion` 在实标准正交基下的情形。

引用：`ex.plane-projection`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
