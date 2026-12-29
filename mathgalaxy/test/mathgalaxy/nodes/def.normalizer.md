# 正规化子　`def.normalizer`
正规化子：把子群整体送到自己的元素
layer 7 · 定义 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=def.normalizer)　·　[节点索引](../index.md)

相关性质与结果 · [正规化子对其子群的共轭作用](./prop.normalizer-action.md) · [正规化子的最大性](./prop.normalizer-maximal.md) · [p-群的真子群严格小于其正规化子](./lem.p-group-subgroups.md)

设 $S$ 是群 $G$ 的子集。$S$ 的**正规化子**定义为
$$N_G(S)=\{g\in G:gSg^{-1}=S\}.$$
这里要求共轭后得到整个原集合。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.normalizer.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.normalizer.3.md)

refs: J. S. Milne, Group Theory, v4.01, Example 4.6, p. 60

## 说明
正规化子允许把集合中的元素互相置换，`def.centralizer` 则要求逐点固定。二者的关系见 `prop.normalizer-action`。

特别地，$N_G(\emptyset)=G$。

引用：`def.normalizer`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
