# 余滤过范畴　`def.cofiltered-category`
余滤过范畴
layer 13 · 定义 · 图与极限 · 范畴论
[在星图里打开](../#n=def.cofiltered-category)　·　[节点索引](../index.md)

一般概念 · [范畴](./def.category.md)

小范畴 $I$ 叫**余滤过**的，如果它的反范畴 $I^{\mathrm{op}}$ 是滤过范畴。具体条件是：

1. $I$ 非空；
2. 任意 $X, Y \in I$ 有**共同下界**：存在 $Z \in I$ 与态射 $Z \to X$、$Z \to Y$；
3. 对任意平行态射 $f, g : X \rightrightarrows Y$，存在 $h : Z \to X$ 使 $f \circ h = g \circ h$。

将以 $I$ 为指标的**余滤过图**中所有箭头反向，得到以 $I^{\mathrm{op}}$ 为指标、取值于目标范畴的对偶范畴的滤过图。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.cofiltered-category.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.cofiltered-category.3.md)

refs: Le Stum, An introduction to condensed mathematics, §1.4（Definition 1.4.1 的对偶）

> 说明见 `notes/def.cofiltered-category.md`

引用：`def.cofiltered-category`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
