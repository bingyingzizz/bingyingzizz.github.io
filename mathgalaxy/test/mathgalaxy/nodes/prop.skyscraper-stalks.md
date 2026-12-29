# 天际线层的茎　`prop.skyscraper-stalks`
天际线层在各点的茎
layer 15 · 命题 · 层上同调 · 同调代数+范畴论
[在星图里打开](../#n=prop.skyscraper-stalks)　·　[节点索引](../index.md)

所属主题 · [阿贝尔群值天际线层](./def.skyscraper-sheaf.md)

设 $X$ 是拓扑空间、$x \in X$、$A$ 是阿贝尔群。则天际线层 $i_{x,*}A$ 在 $y \in X$ 处的茎是

$$(i_{x,*}A)_{y} \;=\; \begin{cases} A, & y \in \overline{\{x\}}, \\ 0, & y \notin \overline{\{x\}} . \end{cases}$$

特别地 $(i_{x,*}A)_{x} = A$；若 $X$ 是 $T_{1}$ 空间（Hausdorff 就够），则 $y \ne x$ 时 $(i_{x,*}A)_{y} = 0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.skyscraper-stalks.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.skyscraper-stalks.3.md)

refs: Iversen, Cohomology of Sheaves —— 茎与 skyscraper sheaf 一章；The Stacks Project, Sheaves on Spaces, Lemma 6.27.2 (Tag 009B), https://stacks.math.columbia.edu/tag/009B

> 说明见 `notes/prop.skyscraper-stalks.md`

引用：`prop.skyscraper-stalks`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
