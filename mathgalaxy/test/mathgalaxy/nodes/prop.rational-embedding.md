# 有理数域到有序域的唯一嵌入　`prop.rational-embedding`
每个有序域都唯一地包含有理数域
layer 18 · 命题 · 数系的构造 · 集合论+抽象代数
[在星图里打开](../#n=prop.rational-embedding)　·　[节点索引](../index.md)

所属主题 · [有理数 ℚ](./def.rat.md)

设 $K$ 是有序域。存在唯一的保幺环同态 $\iota_K:\mathbb Q\to K$。它是单射，并且对任意 $q,r\in\mathbb Q$，
$$q<r\iff\iota_K(q)<\iota_K(r).$$
若 $g:K\to L$ 是有序域之间的保幺环同态，则 $g\circ\iota_K=\iota_L$。

## 它能推出什么 / 谁在用它
- ⇒ [`lem.archimedean`](../nodes/lem.archimedean.md) Archimedes 性质

- …另有出边，续页见 [第 4 页](./prop.rational-embedding.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.rational-embedding.2.md)

refs: The Stacks Project, Algebra, Proposition 10.9.3, Tag 00CP, https://stacks.math.columbia.edu/tag/00CP（分式的延拓；整数部分与保序性为自证）

> 说明见 `notes/prop.rational-embedding.md`

引用：`prop.rational-embedding`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
