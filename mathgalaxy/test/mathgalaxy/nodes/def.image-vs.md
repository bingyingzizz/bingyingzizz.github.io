# 线性映射的像　`def.image-vs`
线性映射的像
layer 10 · 定义 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=def.image-vs)　·　[节点索引](../index.md)

一般概念 · [模同态的像](./def.module-image.md)
特例 · [列空间](./def.column-space.md)

设 $T:V\to W$ 是域 $K$ 上的线性映射。它的**像**是陪域中所有能取到的值组成的集合。
$$\operatorname{im} T=T(V)=\{T(v):v\in V\}\subseteq W.$$

## 它能推出什么 / 谁在用它
- 被 [`thm.rank-nullity`](../nodes/thm.rank-nullity.md) 秩-零化度定理 用

- …另有出边，续页见 [第 3 页](./def.image-vs.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.image-vs.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §3B, Definition 3.16, p. 61（原书取实数域或复数域，定义适用于任意域）

## 说明
把向量空间看成域上的模，就得到模同态的像。像的维数称为秩。线性映射的核是定义域的子空间，两者的子空间性质见 `prop.kernel-image-vs`。

引用：`def.image-vs`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
