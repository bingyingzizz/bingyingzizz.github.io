# 共始函子　`def.coinitial-functor`
共始函子
layer 10 · 定义 · 图与极限 · 范畴论
[在星图里打开](../#n=def.coinitial-functor)　·　[节点索引](../index.md)

一般概念 · [函子](./def.functor.md)

设 $F:J\to I$ 是函子。对 $i\in I$，逗号范畴 $F\downarrow i$ 的对象是二元组 $(j,f)$，其中 $j\in J$，$f:F(j)\to i$。从 $(j,f)$ 到 $(j',f')$ 的态射是满足 $f'F(u)=f$ 的 $u:j\to j'$。

称 $F$ 是**共始的**（coinitial，也写作 **initial**），如果对每个 $i\in I$，范畴 $F\downarrow i$ 都非空且连通。等价地，反范畴之间的函子 $F^{\mathrm{op}}:J^{\mathrm{op}}\to I^{\mathrm{op}}$ 是共尾函子。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.coinitial-functor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.coinitial-functor.3.md)

refs: The Stacks Project, Definition 4.17.3 (§4.17, Tag 09WN)；M. Kashiwara, P. Schapira, Categories and Sheaves (Springer, 2006), Definition 2.5.1, pp. 57–58

> 说明见 `notes/def.coinitial-functor.md`

引用：`def.coinitial-functor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
