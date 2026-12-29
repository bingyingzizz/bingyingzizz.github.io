# 形式导数　`def.formal-derivative`
多项式的形式导数
layer 9 · 定义 · 多项式与因式分解 · 抽象代数
[在星图里打开](../#n=def.formal-derivative)　·　[节点索引](../index.md)

设 $R$ 是交换含幺环。多项式 $f=\sum_{i=0}^n a_i x^i\in R[x]$ 的**形式导数**定义为
$$f'=\sum_{i=1}^n ia_i x^{i-1}.$$
系数 $ia_i$ 表示在环中将 $a_i$ 相加 $i$ 次。常数的形式导数为零，不需取极限或除以任何整数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.formal-derivative.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.formal-derivative.3.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, §2, p. 32, before Lemma 2.19；Keith Conrad, Separability II, Appendix B, Example B.1, p. 10（交换环上的形式导数）；Example B.4（域的特征与导数为零）

## 说明
在特征为素数 $p$ 的域上，$(x^p)'=px^{p-1}=0$，所以导数为零不总意味着多项式是常数。逐项施加环同态与取形式导数可交换，因为环同态保持有限和。

引用：`def.formal-derivative`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
