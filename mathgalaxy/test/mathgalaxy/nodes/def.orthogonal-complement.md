# 正交补　`def.orthogonal-complement`
正交补 $U^{\perp}$ 与直和分解
layer 22 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.orthogonal-complement)　·　[节点索引](../index.md)

相关性质与结果 · [有限维子空间的正交分解](./prop.orthogonal-splitting.md)

设 $U$ 是内积空间 $V$ 的子空间。它的**正交补**是
$$U^\perp=\{v\in V:\ \forall u\in U,\ \langle u,v\rangle=0\}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.orthogonal-complement.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.orthogonal-complement.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 6.46 (inner product case)；Hoffman–Kunze, Linear Algebra, Ch. 8

## 说明
有限维子空间的正交补总是直和补，见 `prop.orthogonal-splitting`，这依赖内积的正定性。对称型、交错型等双线性型也有正交补，定义见 `def.form-orthogonal-complement`，那里的正交补未必是直和补。

引用：`def.orthogonal-complement`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
