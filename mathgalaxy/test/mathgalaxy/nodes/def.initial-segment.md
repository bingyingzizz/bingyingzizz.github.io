# 良序初始段　`def.initial-segment`
良序集的初始段
layer 7 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.initial-segment)　·　[节点索引](../index.md)

设 $(L,\preceq)$ 是良序集，$\prec$ 是相应的严格序。若子集 $I\subseteq L$ 满足：对任意 $x,y\in L$，$x\prec y$ 且 $y\in I$ 蕴含 $x\in I$，就称 $I$ 为**初始段**（带限制的序）。若 $I\ne L$，则称为**真初始段**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.initial-segment.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.initial-segment.3.md)

refs: A. Marks, Set Theory (2026-01-31), §3, p. 16（元素之前的初始段；正文沿用整集也算初始段的约定）

## 说明
本约定允许空初始段和整个 $L$。每个真初始段都由其补集的最小元确定，见 `lem.wellorder-initial-segment`。不是任意子集都向下封闭，例如自然数中的正偶数集。

引用：`def.initial-segment`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
