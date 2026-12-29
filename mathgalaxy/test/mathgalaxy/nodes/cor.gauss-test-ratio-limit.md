# 带首项常数的 Gauss 判别法　`cor.gauss-test-ratio-limit`
相邻项之比按 1/n 展开且首项为任意常数时的敛散判别
layer 37 · 推论 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=cor.gauss-test-ratio-limit)　·　[节点索引](../index.md)

设 $a_n>0$，且存在实数 $\lambda,\mu$ 使

$$\frac{a_n}{a_{n+1}}=\lambda+\frac{\mu}{n}+O\Bigl(\frac{1}{n^{2}}\Bigr)\qquad(n\to\infty).$$

则：

1. $\lambda>1$ 时 $\sum a_n$ 收敛；
2. $\lambda<1$ 时 $\sum a_n$ 发散；
3. $\lambda=1$ 时，$\mu>1$ 则收敛，$\mu\le1$ 则发散。

## 为什么成立（入边，证明在 proofs/）
- [`prop.ratio-test-eventual`](../nodes/prop.ratio-test-eventual.md) 比值判别法（最终控制与上下极限形式） + [`thm.gauss-test`](../nodes/thm.gauss-test.md) Gauss 判别法：比值极限不为一时用比值判别法，等于一时用 Gauss 判别法　[proofs/imp.gauss-test-ratio-limit.md](../proofs/imp.gauss-test-ratio-limit.md)

- …另有入边，续页见 [第 2 页](./cor.gauss-test-ratio-limit.2.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

引用：`cor.gauss-test-ratio-limit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
