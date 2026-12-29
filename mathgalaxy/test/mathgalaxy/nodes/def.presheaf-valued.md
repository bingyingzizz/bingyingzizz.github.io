# 取值一般的预层与层　`def.presheaf-valued`
取值在一般范畴里的层
layer 14 · 定义 · 阿贝尔层 · 同调代数
[在星图里打开](../#n=def.presheaf-valued)　·　[节点索引](../index.md)

> 主题与特例见 [第 2 页](./def.presheaf-valued.2.md)

设 $\mathcal C$ 为小范畴，$\mathcal D$ 为局部小范畴。先取反变函子 $F:\mathcal C^{\mathrm{op}}\to\mathcal D$，其态射是自然变换。

若 $\mathcal C$ 为景，则进一步的粘合条件是：对每个 $Y\in\mathcal D$，集合值预层
$$X\longmapsto\operatorname{Hom}_{\mathcal D}(Y,F(X))$$
都是集合值层。

## 为什么成立（入边，证明在 proofs/）
- [`def.functor`](../nodes/def.functor.md) 函子：用到了定义 函子　[proofs/dep.valued-fun.md](../proofs/dep.valued-fun.md)

- …另有入边，续页见 [第 4 页](./def.presheaf-valued.4.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./def.presheaf-valued.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Definition 5.3.1, p. 105

> 说明见 `notes/def.presheaf-valued.md`

引用：`def.presheaf-valued`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
