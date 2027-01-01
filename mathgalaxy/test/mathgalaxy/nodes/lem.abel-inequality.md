# Abel 不等式　`lem.abel-inequality`
单调系数与有界部分和给出的乘积和估计
layer 23 · 引理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=lem.abel-inequality)　·　[节点索引](../index.md)

设 $m\ge1$，实数 $a_1,\ldots,a_m$ 单调（不增或不减），$b_1,\ldots,b_m$ 为实数，$B_k=\sum_{i=1}^{k}b_i$，且 $M\ge0$ 满足 $\lvert B_k\rvert\le M$（$1\le k\le m$）。则

$$\Bigl\lvert\sum_{i=1}^{m}a_ib_i\Bigr\rvert\le M\bigl(\lvert a_1\rvert+2\lvert a_m\rvert\bigr).$$

## 为什么成立（入边，证明在 proofs/）
- [`lem.abel-summation`](../nodes/lem.abel-summation.md) Abel 求和（分部求和）：分部求和后利用单调性把差分和裂项　[proofs/imp.abel-inequality.md](../proofs/imp.abel-inequality.md)
- [`def.series`](../nodes/def.series.md) 级数收敛：用到了定义 级数收敛　[proofs/dep.series-to-abel-inequality.md](../proofs/dep.series-to-abel-inequality.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

引用：`lem.abel-inequality`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
