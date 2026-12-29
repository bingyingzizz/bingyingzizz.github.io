# Abel 求和（分部求和）　`lem.abel-summation`
Abel 分部求和：有限和恒等式与 Dirichlet 判别法
layer 30 · 引理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=lem.abel-summation)　·　[节点索引](../index.md)

设 $(a_n),(b_n)$ 为数列，$A_n=\sum_{k=1}^{n}a_k$（$A_0=0$）。则对 $n\ge1$，
$$\sum_{k=1}^{n}a_kb_k=A_nb_n-\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$
**推论（Dirichlet 判别法）**：若 $A_n$ 有界、$b_n$ 单调递减且 $b_n\to0$，则 $\sum a_nb_n$ 收敛。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.abel-summation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.abel-summation.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3；Knopp, Theory and Application of Infinite Series

## 说明
分部求和把权重 $b_k$ 换成相邻差。对单调趋零的权重，差的绝对值之和可以望远镜相消，这正是 Dirichlet 判别法适合处理振荡项的原因。

引用：`lem.abel-summation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
