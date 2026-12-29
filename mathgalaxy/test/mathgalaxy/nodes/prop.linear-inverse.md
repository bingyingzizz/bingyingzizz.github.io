# 线性同构的逆　`prop.linear-inverse`
线性同构与线性双侧逆
layer 11 · 命题 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=prop.linear-inverse)　·　[节点索引](../index.md)

所属主题 · [线性同构](./def.linear-isomorphism.md)

设 $T:V\to W$ 是同一域上向量空间之间的线性映射。$T$ 是线性同构当且仅当存在一个线性映射 $S:W\to V$，使 $S\circ T=\operatorname{id}_V$ 且 $T\circ S=\operatorname{id}_W$。此时这个双侧逆唯一，记作 $T^{-1}$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.isomorphism-dimension`](../nodes/prop.isomorphism-dimension.md) 同构的维数判据

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.linear-inverse.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §3D, 3.63, p. 83（原书取实数域或复数域，同一论证适用于任意域）

引用：`prop.linear-inverse`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
