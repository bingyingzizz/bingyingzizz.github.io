# 最大公因数　`def.gcd`
最大公因数
layer 17 · 定义 · 整除与同余 · 数论
[在星图里打开](../#n=def.gcd)　·　[节点索引](../index.md)

设 $a, b \in \mathbb{Z}$ 不全为零。**最大公因数** $\gcd(a, b)$ 是同时整除 $a$ 与 $b$ 的正整数中最大的那个。

## 为什么成立（入边，证明在 proofs/）
- [`def.divides`](../nodes/def.divides.md) 整除：用到了定义 整除　[proofs/e116.definition.md](../proofs/e116.definition.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.gcd.2.md)

refs: 华罗庚《数论导引》第一章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Definition 3.1, p. 16, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
存在性见 `thm.euclid-algorithm`。两个整数互素是指它们的最大公因数等于 $1$。按本定义排除两者全为零的情形，因为每个正整数都是 $0$ 的因数。

引用：`def.gcd`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
