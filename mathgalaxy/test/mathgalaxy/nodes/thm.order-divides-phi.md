# 阶整除 Euler 函数　`thm.order-divides-phi`
$\operatorname{ord}_{n}(a) \mid \varphi(n)$
layer 20 · 定理 · 二次剩余与原根 · 数论
[在星图里打开](../#n=thm.order-divides-phi)　·　[节点索引](../index.md)

所属主题 · [模 n 的阶](./def.order-mod-n.md)

设 $n\ge1$ 为整数，$a$ 为整数且 $\gcd(a, n) = 1$。则模阶存在，且 $\operatorname{ord}_{n}(a) \mid \varphi(n)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.order-divides-phi.2.md)

refs: T. M. Apostol, Introduction to Analytic Number Theory, Ch. 10 (Primitive Roots)；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Proposition 17.6, p. 94, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
这里 $\operatorname{ord}_{n}(a)$ 是幂序列的最小正周期，$\varphi(n)$ 是单位群的阶。循环子群的阶与周期的关系见 `prop.cyclic-model`。取 $\varphi(n)$ 为周期的倍数即得 $a^{\varphi(n)}\equiv1\pmod n$，见 `thm.euler-theorem`。

引用：`thm.order-divides-phi`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
