# Möbius 反演　`thm.mobius-inversion`
从和函数还原原函数
layer 22 · 定理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=thm.mobius-inversion)　·　[节点索引](../index.md)

设 $f, g : \mathbb{N}^{+} \to \mathbb{C}$。则

$$g(n) = \sum_{d \mid n} f(d)\quad \forall n \qquad \iff \qquad f(n) = \sum_{d \mid n} \mu(d)\, g\!\left(\frac{n}{d}\right) \quad \forall n .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 3 页](./thm.mobius-inversion.3.md)

## English abstract · reviewed by Diamond internal /root/en_e_author (2026-12-30) · Chinese is authoritative
> English abstract 续见 [第 2 页](./thm.mobius-inversion.2.md)

refs: 华罗庚《数论导引》第六章；T. M. Apostol, Introduction to Analytic Number Theory, Theorem 2.9

## 说明
反演公式从所有正因数上的和恢复原函数。例如由 `prop.euler-phi-divisor-sum` 的 $\sum_{d\mid n}\varphi(d)=n$ 可得
$$\varphi(n)=\sum_{d\mid n}\mu(d)\frac{n}{d}.$$
这里的和都是有限和，不涉及无穷级数的换序。

引用：`thm.mobius-inversion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
