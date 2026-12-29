# 拓扑群的平移是同胚　`prop.topological-group-translations`
拓扑群的左、右平移是同胚
layer 9 · 命题 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=prop.topological-group-translations)　·　[节点索引](../index.md)

所属主题 · [拓扑群](./def.topological-group.md)

设 $G$ 是拓扑群，$g\in G$。左平移与右平移
$$L_g:G\to G,\quad x\mapsto gx,\qquad R_g:G\to G,\quad x\mapsto xg$$
都是同胚，逆映射分别为 $L_{g^{-1}}$ 和 $R_{g^{-1}}$。

因此子集 $A\subseteq G$ 开，当且仅当 $gA$ 开，也当且仅当 $Ag$ 开。把「开」换成「闭」，结论同样成立。$N$ 是单位元 $e$ 的邻域，当且仅当 $gN$ 是 $g$ 的邻域，也当且仅当 $Ng$ 是 $g$ 的邻域。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.topological-group-translations.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.topological-group-translations.5.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, Ch. 7, pp. 93–94

> 说明见 `notes/prop.topological-group-translations.md`

引用：`prop.topological-group-translations`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
