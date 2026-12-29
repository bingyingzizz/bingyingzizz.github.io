# 广义特征向量　`def.generalized-eigenvector`
广义特征向量与广义特征子空间
layer 13 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.generalized-eigenvector)　·　[节点索引](../index.md)

相关性质与结果 · [广义特征子空间的维数与核的稳定](./prop.generalized-multiplicity.md)

设 $T:V\to V$ 为域 $K$ 上的线性算子。对特征值 $\lambda\in K$，满足 $(T-\lambda I)^kv=0$ 的非零向量 $v$ 称为广义特征向量，其中 $k\ge1$，最小的这样的 $k$ 称为其阶。广义特征子空间为
$$G_\lambda=\bigcup_{k\ge1}\ker(T-\lambda I)^k.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.generalized-eigenvector.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.generalized-eigenvector.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 8.19–8.22, 8.46 (complex case)；Hoffman and Kunze, Linear Algebra, 2nd ed., §§6.8, 7.3

## 说明
取 $k=1$ 就得到通常的特征向量。广义特征子空间还包含零向量。

引用：`def.generalized-eigenvector`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
