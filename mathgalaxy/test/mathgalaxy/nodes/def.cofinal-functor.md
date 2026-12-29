# 共尾函子　`def.cofinal-functor`
共尾函子
layer 9 · 定义 · 图与极限 · 范畴论
[在星图里打开](../#n=def.cofinal-functor)　·　[节点索引](../index.md)

一般概念 · [函子](./def.functor.md)

设 $F : J \to I$ 是函子。对 $i \in I$，逗号范畴 $i \downarrow F$ 的对象是二元组 $(j,f)$，其中 $j \in J$，$f : i \to F(j)$。从 $(j,f)$ 到 $(j',f')$ 的态射是满足 $F(u)f=f'$ 的 $u:j\to j'$。

称 $F$ 是**共尾的**（cofinal，也写作 **final**），如果对每个 $i \in I$，范畴 $i \downarrow F$ 都非空且连通。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.cofinal-functor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.cofinal-functor.3.md)

refs: Le Stum, An introduction to condensed mathematics, §1.3；M. Kashiwara, P. Schapira, Categories and Sheaves (Springer, 2006), Definition 2.5.1, pp. 57–58

> 说明见 `notes/def.cofinal-functor.md`

引用：`def.cofinal-functor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
