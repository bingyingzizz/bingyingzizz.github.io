# Gram 矩阵　`def.gram-matrix`
Gram 矩阵：内积的矩阵
layer 21 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.gram-matrix)　·　[节点索引](../index.md)

相关性质与结果 · [Gram 行列式与正交化](./prop.gram-determinant.md) · [Gram 矩阵的正定性与线性无关](./prop.gram-positive.md) · [内积的坐标与 Gram 矩阵换基](./prop.gram-coordinates.md)

设 $v_1,\ldots,v_k$ 是实或复内积空间中的一组向量，其中 $k\ge 1$。它们的 **Gram 矩阵**为
$$G_{ij}=\langle v_j,v_i\rangle,\qquad 1\le i,j\le k.$$
称 $\det G$ 为 Gram 行列式。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.gram-matrix.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.gram-matrix.3.md)

refs: A. W. Knapp, Basic Algebra, 2nd ed., Ch. III, Problem 17, p. 114（原书按第一个向量的下标排列行。此处取其转置，行列式不变）

## 说明
内积对第一变元线性。若把两个指标交换，得到 $G^{\mathsf T}$。例如在复直线上取 $v_1=1,v_2=i$，则 $G_{12}=i$ 而 $G_{21}=-i$。

引用：`def.gram-matrix`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
