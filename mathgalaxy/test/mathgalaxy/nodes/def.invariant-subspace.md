# 不变子空间　`def.invariant-subspace`
不变子空间
layer 11 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.invariant-subspace)　·　[节点索引](../index.md)

设 $T : V \to V$ 线性。子空间 $U \subseteq V$ 叫 $T$-**不变**的，当且仅当

$$T(U) \subseteq U$$

即 $u \in U \implies T(u) \in U$。此时 $T$ 限制在 $U$ 上给出一个线性映射 $T|_U : U \to U$。

$\{0\}$ 与 $V$ 永远是 $T$-不变的（**平凡**不变子空间）；$T$ 的核与像也都是 $T$-不变的。

## 它能推出什么 / 谁在用它
- 被 [`prop.cyclic-annihilator`](../nodes/prop.cyclic-annihilator.md) 循环子空间的基与向量零化理想 用

- …另有出边，续页见 [第 3 页](./def.invariant-subspace.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.invariant-subspace.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 5.2 (real and complex cases)；Hoffman–Kunze, Linear Algebra, Ch. 6；Lang, Linear Algebra

> 说明见 `notes/def.invariant-subspace.md`

引用：`def.invariant-subspace`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
