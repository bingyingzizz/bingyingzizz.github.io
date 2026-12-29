# 覆盖筛构成滤子　`prop.covering-sieves-filter`
$J(X)$ 是筛的序集上的滤子
layer 12 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.covering-sieves-filter)　·　[节点索引](../index.md)

所属主题 · [筛](./def.sieve.md)

对每个 $X$，$J(X)$（$X$ 上的覆盖筛全体）在筛的偏序中构成**允许非真的滤子**（这里允许空筛覆盖）：

1. $J(X) \ne \emptyset$；
2. $R, R' \in J(X) \implies R \cap R' \in J(X)$（即 $J(X)$ 对有限交封闭）；
3. $R \in J(X)$ 且 $R \subseteq R' \implies R' \in J(X)$（对更大的筛封闭）。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.covering-sieve-epi`](../nodes/prop.covering-sieve-epi.md) 覆盖筛与关联层余积满态射

- …另有出边，续页见 [第 3 页](./prop.covering-sieves-filter.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.covering-sieves-filter.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 3.11

引用：`prop.covering-sieves-filter`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
