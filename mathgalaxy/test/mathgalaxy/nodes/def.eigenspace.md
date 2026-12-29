# 特征子空间　`def.eigenspace`
特征子空间与几何重数
layer 12 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.eigenspace)　·　[节点索引](../index.md)

相关性质与结果 · [几何重数不超过代数重数](./prop.eigenspace-multiplicity.md)

设 $\lambda$ 是线性算子 $T:V\to V$ 的特征值。称
$$E_\lambda=\ker(T-\lambda I)=\{v\in V:Tv=\lambda v\}$$
为相应的**特征子空间**，其维数称为**几何重数**。

## 它能推出什么 / 谁在用它
- 被 [`thm.diagonalizable`](../nodes/thm.diagonalizable.md) 可对角化判据 用

- …另有出边，续页见 [第 3 页](./def.eigenspace.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.eigenspace.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §§5A–5D (real and complex cases)；Hoffman and Kunze, Linear Algebra, 2nd ed., Ch. 6, §§6.2–6.4

## 说明
特征子空间包含零向量，特征向量则要求非零。几何重数与代数重数的比较见 `prop.eigenspace-multiplicity`。

引用：`def.eigenspace`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
