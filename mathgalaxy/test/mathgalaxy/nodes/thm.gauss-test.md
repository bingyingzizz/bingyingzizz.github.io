# Gauss 判别法　`thm.gauss-test`
Gauss 判别法：比值展开到 $1/n$ 项
layer 36 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.gauss-test)　·　[节点索引](../index.md)

设 $a_n>0$，且存在 $\mu\in\mathbb{R}$ 与 $\delta>0$，使
$$\frac{a_n}{a_{n+1}}=1+\frac{\mu}{n}+O\Bigl(\frac{1}{n^{1+\delta}}\Bigr)\qquad(n\to\infty).$$
则 $\mu>1$ 时 $\sum a_n$ 收敛；$\mu\le1$ 时 $\sum a_n$ 发散。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.gauss-test.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.gauss-test.4.md)

refs: Knopp, Theory and Application of Infinite Series；Bromwich, An Introduction to the Theory of Infinite Series

## 说明
例如 $\sum 1/n$ 对应临界值 $\mu=1$，而 $\sum n^{-1-\varepsilon}$ 在 $\varepsilon>0$ 时有 $\mu=1+\varepsilon$。若只控制余项为 $O(1/(n\log n))$，临界情形就需要更精细的判别，例如考察 $1/(n(\log n)^2)$。

引用：`thm.gauss-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
