# 夹逼定理　`thm.squeeze`
夹逼定理
layer 22 · 定理 · 实数与极限 · 数学分析
[在星图里打开](../#n=thm.squeeze)　·　[节点索引](../index.md)

**(数列版)** 设存在 $N_0$，使 $n \ge N_0$ 时 $a_n \le x_n \le b_n$。若 $a_n \to L$ 且 $b_n \to L$，则 $x_n \to L$。

**(函数版)** 设 $f,g,h$ 是 $D\subseteq\mathbb R$ 上的实值函数，$x_0$ 是 $D$ 的聚点，且在 $x_0$ 的某个去心邻域内，对 $D$ 中的点都有 $g(x) \le f(x) \le h(x)$。若

$$\lim_{x \to x_0} g(x) = \lim_{x \to x_0} h(x) = L$$

则 $\lim_{x \to x_0} f(x) = L$。

两种情形中 $L$ 都是实数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.squeeze.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.squeeze.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.2.1, 3.1.11

## 说明
需要两侧趋于同一个值 $L$，由此可推出中间量的极限存在并等于 $L$。若只有 $x_n\le y_n$ 且 $y_n\to L$，仍有 $\limsup x_n\le L$，但 $x_n$ 未必收敛。

引用：`thm.squeeze`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
