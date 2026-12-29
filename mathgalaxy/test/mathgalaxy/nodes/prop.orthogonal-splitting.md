# 有限维子空间的正交分解　`prop.orthogonal-splitting`
有限维子空间的正交分解
layer 26 · 命题 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=prop.orthogonal-splitting)　·　[节点索引](../index.md)

所属主题 · [正交补](./def.orthogonal-complement.md)

内积空间 $V$ 中的有限维子空间 $U$ 满足
$$V=U\oplus U^\perp,\qquad (U^\perp)^\perp=U.$$
其中 $U^\perp$ 是唯一与 $U$ 正交的直和补。若 $V$ 也有限维，则 $\dim U^\perp=\dim V-\dim U$。

## 为什么成立（入边，证明在 proofs/）
- [`thm.gram-schmidt`](../nodes/thm.gram-schmidt.md) Gram–Schmidt 正交化 + [`def.orthogonal-complement`](../nodes/def.orthogonal-complement.md) 正交补：从向量中减去沿各基向量的分量　[proofs/imp.orthogonal-splitting.md](../proofs/imp.orthogonal-splitting.md)

- …另有入边，续页见 [第 2 页](./prop.orthogonal-splitting.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.orthogonal-splitting.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 6.48–6.52

引用：`prop.orthogonal-splitting`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
