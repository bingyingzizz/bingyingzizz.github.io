# Fermat 小定理　`thm.fermat-little`
Fermat 小定理：模素数时幂同余于一
layer 21 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.fermat-little)　·　[节点索引](../index.md)

一般结论 · [Euler 定理](./thm.euler-theorem.md)

设 $p$ 是素数，$a\in\mathbb Z$ 且 $p\nmid a$。则

$$a^{p-1} \equiv 1 \pmod p ,$$

从而对**一切**整数 $a$ 有 $a^{p} \equiv a \pmod p$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.fermat-little.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.fermat-little.3.md)

refs: 华罗庚《数论导引》第二章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 12.5, p. 65, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
取 `thm.euler-theorem` 中的 $n=p$ 即得。逆命题不成立。例如 $561=3\cdot11\cdot17$，而 $2,10,16$ 都整除 $560$。对与 $561$ 互素的 $a$，分别应用本定理可得 $a^{560}$ 模这三个素数均为 $1$，再由 `thm.crt` 即得模 $561$ 也为 $1$。

引用：`thm.fermat-little`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
