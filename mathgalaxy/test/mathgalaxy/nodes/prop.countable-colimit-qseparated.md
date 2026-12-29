# 可数递增余极限是拟分离的　`prop.countable-colimit-qseparated`
$X = \varinjlim_{n} S_{n}$（含入、可数）$\implies$ 拟分离
layer 37 · 命题 · 凝聚态集 · 凝聚态数学
[在星图里打开](../#n=prop.countable-colimit-qseparated)　·　[节点索引](../index.md)

所属主题 · [拟分离对象](./def.quasi-separated.md)

若 $X = \varinjlim_{n \in \mathbb{N}} S_{n}$ 是由紧 Hausdorff 空间组成的序列沿**含入** $S_{n} \hookrightarrow S_{n+1}$ 的拓扑余极限，则

1. $X$ 作为凝聚态集是**拟分离**的；
2. 这个余极限**在 $\mathrm{Cond}$ 里算也一样**：$X \cong \varinjlim_{n} S_{n}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.countable-colimit-qseparated.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 4.12

## 说明
各层在并空间中是闭子空间，未必是开集。可数性使得每个紧子集都落在某一层。不可数离散空间虽局部紧，却不是可数个紧子集的并。

引用：`prop.countable-colimit-qseparated`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
