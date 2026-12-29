# 直和与补空间　`def.direct-sum`
直和 $V = U \oplus W$ 与补空间
layer 10 · 定义 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=def.direct-sum)　·　[节点索引](../index.md)

一般概念 · [模的内直和](./def.module-internal-direct-sum.md)
相关性质与结果 · [直和的唯一分解判据](./prop.direct-sum-criterion.md) · [补空间的存在与商空间的实现](./prop.subspace-complement.md)

设 $U,W$ 为向量空间 $V$ 的子空间。记 $U+W=\{u+w:u\in U,\ w\in W\}$。若 $U+W=V$ 且 $U\cap W=\{0\}$，称 $V$ 是二者的**内部直和**，记作 $V=U\oplus W$。此时称 $W$ 是 $U$ 在 $V$ 中的**补空间**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.direct-sum.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.direct-sum.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 1.41, 1.46；Hoffman–Kunze, Linear Algebra, Ch. 3

## 说明
在非零空间中，取 $U=W=V$ 时和是全空间，交却非零。取 $U=W=\{0\}$ 时交为零，和却不是全空间。见 `prop.direct-sum-criterion`。

引用：`def.direct-sum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
