# Чебышёв 估计　`thm.chebyshev-estimate`
$\pi(x)$ 与 $x/\log x$ 同阶（初等上下界）
layer 31 · 定理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=thm.chebyshev-estimate)　·　[节点索引](../index.md)

存在常数 $0 < c_{1} < c_{2}$ 使对一切 $x \ge 2$，

$$c_{1}\,\frac{x}{\log x} < \pi(x) < c_{2}\,\frac{x}{\log x} .$$

（$\pi(x) \asymp x/\log x$；初等证明给出的常数例如 $0.28$ 与 $6$。）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.chebyshev-estimate.2.md)

refs: Apostol, Introduction to Analytic Number Theory, Ch. 4 (Chebyshev estimates)；Z. Rudnick, Analytic Number Theory (Spring 2022), Lecture 1: The Elementary Theory of Primes, Theorem 3.1, pp. 5–8, https://www.math.tau.ac.il/~rudnick/courses/analytic%20number%20theory%202022/elementary_primes_in_AP.pdf

## 说明
估计给出素数计数函数的增长量级，尚未给出渐近等价。下界来自中央二项式系数的大小与其素因子贡献的比较，见 `lem.central-binomial-valuation`。上界先控制素数的对数和，见 `lem.primorial-bound`。

引用：`thm.chebyshev-estimate`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
