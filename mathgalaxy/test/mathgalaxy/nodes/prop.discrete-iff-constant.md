# 离散即常　`prop.discrete-iff-constant`
$X$ 离散 $\iff$ 常 $\iff$ 由紧 Hausdorff 空间的离散商决定
layer 34 · 命题 · 凝聚态集 · 凝聚态数学
[在星图里打开](../#n=prop.discrete-iff-constant)　·　[节点索引](../index.md)

所属主题 · [离散凝聚态集](./def.discrete-condensed-set.md)

对凝聚态集 $X$，以下等价：
1. $X$ 是离散凝聚态集，即存在离散空间 $E$ 使 $X\simeq\underline E$；
2. $X$ 同构于某集合 $E$ 的常预层的层化；
3. 对每个界内紧 Hausdorff 空间 $S$，拉回诱导双射
$$\varinjlim_{S\twoheadrightarrow Q} X(Q)\longrightarrow X(S),$$
其中 $Q$ 遍历有限离散商，按细化取余极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.discrete-iff-constant.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.discrete-iff-constant.4.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 4.5

## 说明
可用有限闭开分划来索引这些商。$S$ 非空连通时只有单点商；$S$ 为空时有空商，且 $X(\emptyset)$ 是单点集。

引用：`prop.discrete-iff-constant`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
