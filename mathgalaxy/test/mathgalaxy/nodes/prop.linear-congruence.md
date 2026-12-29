# 一次同余方程的可解判据与解集　`prop.linear-congruence`
一次同余方程的可解判据与解集
layer 19 · 命题 · 整除与同余 · 数论
[在星图里打开](../#n=prop.linear-congruence)　·　[节点索引](../index.md)

所属主题 · [同余](./def.congruence.md)

设 $a,b\in\mathbb Z$，$n\ge1$，$d=\gcd(a,n)$。方程 $ax\equiv b\pmod n$ 有解当且仅当 $d\mid b$。有解时全部解组成模 $n/d$ 的一个同余类。

## 为什么成立（入边，证明在 proofs/）
- [`def.congruence`](../nodes/def.congruence.md) 同余 + [`thm.bezout`](../nodes/thm.bezout.md) Bézout 恒等式 + [`prop.integer-divisibility-laws`](../nodes/prop.integer-divisibility-laws.md) 整除的基本性质：先判定整系数组合，再比较两解之差　[proofs/imp.linear-congruence.md](../proofs/imp.linear-congruence.md)

- …另有入边，续页见 [第 2 页](./prop.linear-congruence.2.md)

refs: 华罗庚《数论导引》第二章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 10.3, pp. 55–56, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

引用：`prop.linear-congruence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
