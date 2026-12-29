# 并与交的分配律　`prop.set-distributive-laws`
任意族的并与交的分配律
layer 2 · 命题 · 集合的构造 · 集合论
[在星图里打开](../#n=prop.set-distributive-laws)　·　[节点索引](../index.md)

所属主题 · [并集与交集](./def.union-inter.md)

设 $B$ 是集合，$(A_i)_{i\in I}$ 是以集合 $I$ 为指标的集合族。则
$$B\cap\bigcup_{i\in I}A_i=\bigcup_{i\in I}(B\cap A_i).$$
若 $I\ne\emptyset$，则
$$B\cup\bigcap_{i\in I}A_i=\bigcap_{i\in I}(B\cup A_i).$$
若 $B$ 和各个 $A_i$ 都是全集 $X$ 的子集，并约定空族的交为 $X$，则第二式对 $I=\emptyset$ 也成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.set-distributive-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.set-distributive-laws.3.md)

refs: Math 521 (UW–Madison, Spring 2010), §4.7, p. 10（任意族的并与交；空指标集的情形为自证）

> 说明见 `notes/prop.set-distributive-laws.md`

引用：`prop.set-distributive-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
