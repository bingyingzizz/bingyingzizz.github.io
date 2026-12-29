# 正交投影　`def.orthogonal-projection`
正交投影
layer 23 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.orthogonal-projection)　·　[节点索引](../index.md)

相关性质与结果 · [正交投影的幂等与自伴判据](./prop.orthogonal-projection-criterion.md) · [最佳逼近与投影公式](./thm.projection-formula.md) · [到坐标平面的投影](./ex.plane-projection.md)

设 $U$ 是内积空间 $V$ 的子空间，且 $V=U\oplus U^\perp$。把 $v\in V$ 唯一写成 $v=u+w$，其中 $u\in U$、$w\in U^\perp$。称 $P_U:V\to V$，$P_Uv=u$ 为到 $U$ 的**正交投影**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.orthogonal-projection.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.orthogonal-projection.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 6.55–6.57 (finite-dimensional subspace)

## 说明
当 $U$ 有限维时，$U$ 与它的正交补总能给出正交分解，无须假设整个空间有限维。对 Hilbert 空间中的闭子空间，见 `thm.projection-subspace`。

引用：`def.orthogonal-projection`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
