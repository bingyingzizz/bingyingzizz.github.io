# 凝聚态化保不交并　`prop.underlying-preserves-coproduct`
$X = \coprod_{i} X_{i}$ $\implies$ $\underline{X} = \coprod_{i}\underline{X_{i}}$
layer 21 · 命题 · 凝聚态集 · 凝聚态数学
[在星图里打开](../#n=prop.underlying-preserves-coproduct)　·　[节点索引](../index.md)

若拓扑空间 $X$ 是开子空间的拓扑不交并 $X = \coprod_{i \in I} X_{i}$，则它的凝聚态集就是各块的凝聚态集在 $\mathrm{Cond}$ 里的**余积**：

$$\underline{X} \cong \coprod_{i \in I} \underline{X_{i}}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.underlying-preserves-coproduct.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 4.8

## 说明
由 `thm.top-cond-adjoint`，凝聚态化是右伴随。若仅有底集分划，分块的逆像可以不开，粘合论证就不再适用。这里的余积公式依赖紧探针上的有限开闭分解，不能由右伴随性直接推出。

引用：`prop.underlying-preserves-coproduct`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
