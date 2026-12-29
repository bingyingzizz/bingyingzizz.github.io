# 拉阿伯判别法（Raabe）　`thm.raabe-test`
Raabe 判别法：$n(a_n/a_{n+1}-1)$ 的极限
layer 35 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.raabe-test)　·　[节点索引](../index.md)

一般结论 · [Kummer 判别法](./thm.kummer.md)

设 $a_n>0$，$R=\lim_{n\to\infty} n\Bigl(\frac{a_n}{a_{n+1}}-1\Bigr)$。则
1. $R>1$ 时 $\sum a_n$ 收敛；
2. $R<1$ 时 $\sum a_n$ 发散；
3. $R=1$ 时判别法失效。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.gauss-test`](../nodes/thm.gauss-test.md) Gauss 判别法

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.raabe-test.2.md)

refs: Knopp, Theory and Application of Infinite Series；Rudin, Principles of Mathematical Analysis, Ch. 3

## 说明
在 `thm.kummer` 中取 $c_n=n$ 就得到非临界两支。临界时可以继续考察相邻项之比中更小的修正项，见 `thm.bertrand-test`、`thm.gauss-test`。

引用：`thm.raabe-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
