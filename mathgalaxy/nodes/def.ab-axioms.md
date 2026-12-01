# Grothendieck 的 AB 公理　`def.ab-axioms`
Grothendieck 的 AB 公理（AB1–AB6）
layer 20 · 定义 · 加法与阿贝尔范畴 · 同调代数
[在星图里打开](../#n=def.ab-axioms)　·　[节点索引](../index.md)

采用本库的 AB 公理编号：AB1 为预阿贝尔，AB2 为阿贝尔；AB3 为 AB2 且有所有小余极限；AB4 为 AB3 且任意小余积正合；AB5 为 AB4 且滤过余极限正合。带星号者取相应对偶。

AB6 为 AB5 且有小积，并要求：对每个小指标集 $J$、各自的小滤过范畴 $I_j$ 及函子 $M_j:I_j\to\mathcal C$，自然映射

$$\varinjlim_{(i_j)_j\in\prod_j I_j}\prod_{j\in J}M_j(i_j)\longrightarrow\prod_{j\in J}\varinjlim_{i_j\in I_j}M_j(i_j)$$

是同构。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.ab6`](../nodes/prop.ab6.md) AB6：滤过余极限与积交换

- …另有出边，续页见 [nodes/def.ab-axioms.4.md](./def.ab-axioms.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [nodes/def.ab-axioms.2.md](./def.ab-axioms.2.md)

refs: Le Stum, Definition 5.2.5

> 说明见 `notes/def.ab-axioms.md`

引用：`def.ab-axioms`（内容 v0.9.4）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
