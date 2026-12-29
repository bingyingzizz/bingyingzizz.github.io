# 子对象构成有界格　`prop.subobject-lattice`
预拓扑斯中子对象构成有界分配格
layer 19 · 命题 · 拓扑斯 · 范畴论
[在星图里打开](../#n=prop.subobject-lattice)　·　[节点索引](../index.md)

所属主题 · [预拓扑斯](./def.pretopos.md)

设 $\mathcal C$ 是预拓扑斯，$X\in\mathcal C$。以到 $X$ 的单态射的同构类为子对象，按因子分解排序。它们构成有界格（若 $X$ 的子对象不组成小集合，可按大偏序理解）。交由拉回给出，并为

$$X_{1} \cup X_{2} := \operatorname{im}\bigl(X_{1} \coprod X_{2} \to X\bigr)$$

沿任意态射拉回保持交、并、顶元和底元。特别地，这个格满足分配律
$$A\cap(B\cup C)=(A\cap B)\cup(A\cap C).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.subobject-lattice.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Exercise 3.33, p. 73.

## 说明
顶元由恒等态射给出，底元由 $0\to X$ 给出。空余积的万有性使始对象在拉回下稳定，故底元也在拉回下保持。

引用：`prop.subobject-lattice`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
