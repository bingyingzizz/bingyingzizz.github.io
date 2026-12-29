# 向量丛的逐纤维运算　`def.bundle-operations`　·　续页（第 2 页）
[在星图里打开](../#n=def.bundle-operations)　·　第 1 页 [nodes/def.bundle-operations.md](./def.bundle-operations.md)

## 陈述（续）
设 $E,E'$ 是 $M$ 上同一标量域 $\mathbb K$ 的光滑向量丛，秩分别为 $k,l$。在每点 $p\in M$ 处对纤维作线性代数运算，得到下列向量丛。

- **直和** $E\oplus E'$，也称 **Whitney 和**，纤维为 $E_p\oplus E'_p$，秩为 $k+l$。
- **对偶丛** $E^*$，纤维为 $(E_p)^*$，秩为 $k$。
- **张量积** $E\otimes E'$，纤维为 $E_p\otimes_{\mathbb K}E'_p$，秩为 $kl$。
- **外幂** $\Lambda^jE$，纤维为 $\Lambda^j(E_p)$，$0\le j\le k$，秩为 $\binom kj$。线丛 $\Lambda^kE$ 称为 $E$ 的**行列式线丛**。

在 $E,E'$ 都平凡化的开集上，取由局部标架诱导的标架。各构造的转移函数与光滑结构见 `prop.bundle-operations-smooth`。

> 续见 [nodes/def.bundle-operations.3.md](./def.bundle-operations.3.md)
