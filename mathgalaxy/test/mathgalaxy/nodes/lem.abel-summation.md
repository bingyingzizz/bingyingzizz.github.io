# Abel 求和（分部求和）　`lem.abel-summation`
Abel 分部求和：有限和恒等式与 Dirichlet 判别法
layer 22 · 引理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=lem.abel-summation)　·　[节点索引](../index.md)

相关性质与结果 · [Abel 分部求和的积分形式](./lem.abel-summation-integral.md)

设 $(a_n),(b_n)$ 为实数列或复数列，$A_n=\sum_{k=1}^{n}a_k$（$A_0=0$）。则对 $n\ge1$，
$$\sum_{k=1}^{n}a_kb_k=A_nb_n-\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.series`](../nodes/def.series.md) 级数收敛：Abel 有限分部求和恒等式　[proofs/imp.abel-summation.md](../proofs/imp.abel-summation.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./lem.abel-summation.2.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3；Knopp, Theory and Application of Infinite Series

> 说明见 `notes/lem.abel-summation.md`

引用：`lem.abel-summation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
