# 离散对数　`def.discrete-log`
以原根为底的离散对数
layer 21 · 定义 · 二次剩余与原根 · 数论
[在星图里打开](../#n=def.discrete-log)　·　[节点索引](../index.md)

设 $n$ 为正整数，$g$ 是模 $n$ 的原根，$a$ 为整数且 $\gcd(a, n) = 1$。把 $a$ 写成

$$a \equiv g^{k} \pmod n, \qquad 0 \le k < \varphi(n) ,$$

这个唯一的 $k$ 叫 $a$ 的**离散对数**，记 $k = \log_{g} a$。

## 为什么成立（入边，证明在 proofs/）
- [`def.primitive-root`](../nodes/def.primitive-root.md) 原根：用到了定义 原根　[proofs/e158.definition.md](../proofs/e158.definition.md)

- …另有入边，续页见 [第 2 页](./def.discrete-log.2.md)

refs: 华罗庚《数论导引》第五章；Apostol, Ch. 10；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lecture 17, pp. 92–95（离散对数、周期和原根；本条选择唯一标准代表）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

> 说明见 `notes/def.discrete-log.md`

引用：`def.discrete-log`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
