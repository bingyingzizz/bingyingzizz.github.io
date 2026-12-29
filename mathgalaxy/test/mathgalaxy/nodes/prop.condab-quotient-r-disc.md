# R/R_disc 在 Stone 上的截面　`prop.condab-quotient-r-disc`
$Q = \mathbb{R}/\mathbb{R}^{\mathrm{disc}}$ 的截面是连续函数模局部常值函数
layer 37 · 命题 · 导出 Hom 的具体计算 · 凝聚态数学
[在星图里打开](../#n=prop.condab-quotient-r-disc)　·　[节点索引](../index.md)

记 $Q := \mathbb{R}/\mathbb{R}^{\mathrm{disc}}$（把 $\mathbb{R}^{\mathrm{disc}}$ 看成离散拓扑的加法群，$\mathbb{R}$ 取通常拓扑，商在凝聚态阿贝尔群里取）。设 $S$ 是测试界内的 **Stone 空间**。则

$$Q(S) \;=\; C(S, \mathbb{R})\,\big/\,C(S, \mathbb{R}^{\mathrm{disc}}),$$

即：到 $\mathbb{R}$ 的连续函数，模去**局部常值**函数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.condab-quotient-r-disc.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 8.3

## 说明
商群非零的条件是存在非局部常值的连续实函数。有限离散空间上的商为零。取收敛序列空间 $S=\{0\}\cup\{1/n:n\ge1\}\subset\mathbb R$，其包含映射在零点附近不恒定，因而给出非零类。

引用：`prop.condab-quotient-r-disc`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
