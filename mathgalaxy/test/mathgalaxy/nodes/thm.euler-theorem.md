# Euler 定理　`thm.euler-theorem`
Euler 定理：互素时幂同余于一
layer 21 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.euler-theorem)　·　[节点索引](../index.md)

一般结论 · [有限群元素的阶整除群阶](./prop.finite-group-power-order.md)
特例 · [Fermat 小定理](./thm.fermat-little.md)

设 $a\in\mathbb Z$、$n\ge1$ 为正整数，且 $\gcd(a,n)=1$。则

$$a^{\varphi(n)} \equiv 1 \pmod n .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.euler-theorem.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.euler-theorem.4.md)

refs: 华罗庚《数论导引》第二章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 12.4, p. 64, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
$\gcd(a, n) > 1$ 时结论一般不成立：$2^{2} = 4 \equiv 0 \pmod 4$，而 $\varphi(4) = 2$。

这是 `prop.finite-group-power-order` 取模 $n$ 剩余类环的单位群所得特例。模 $1$ 时该群是平凡群，同余结论也成立。

引用：`thm.euler-theorem`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
