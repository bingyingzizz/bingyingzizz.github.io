# 素数定理　`thm.prime-number-theorem`
$\pi(x) \sim x/\log x$
layer 48 · 定理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=thm.prime-number-theorem)　·　[节点索引](../index.md)

$$\lim_{x \to \infty} \frac{\pi(x)}{x / \log x} = 1 .$$

等价形式：$\theta(x) \sim x$、$\psi(x) \sim x$、$p_{n} \sim n\log n$（$p_{n}$ 是第 $n$ 个素数）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.prime-number-theorem.2.md)

refs: D. J. Newman, Simple Analytic Proof of the Prime Number Theorem, Amer. Math. Monthly 87 (1980), 693–696；D. Zagier, Newman's Short Proof of the Prime Number Theorem, Amer. Math. Monthly 104 (1997), 705–708；Apostol, Introduction to Analytic Number Theory, Ch. 4, 13

## 说明
先用对数导数公式把素数幂的权重写入复函数，再结合无零点定理和 Newman 的 Tauber 型定理得到渐近式。三种计数的转换见 `lem.psi-theta-asymptotic` 与 `lem.theta-pi-equivalence`。

引用：`thm.prime-number-theorem`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
