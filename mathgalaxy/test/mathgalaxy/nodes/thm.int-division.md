# 整数的带余除法　`thm.int-division`
带余除法：商与余数，余数小于除数
layer 17 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.int-division)　·　[节点索引](../index.md)

设 $a, b \in \mathbb{Z}$ 且 $b \ne 0$。则存在**唯一**的 $q, r \in \mathbb{Z}$ 使

$$a = qb + r, \qquad 0 \le r < |b| .$$

$q$ 叫**商**，$r$ 叫**余数**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.int-division.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.int-division.3.md)

refs: 华罗庚《数论导引》第一章；Borevich–Shafarevich, Number Theory, Ch. 1；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 2.3, pp. 12–13 and Problem 2.4, p. 15（负除数为习题）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
良序性用于非负候选余数的集合，通常次序下的 $\mathbb Z$ 没有最小元。负除数可先取绝对值，再将所得商变号，余数不变。多项式带余除法则用次数衡量余数的大小。

引用：`thm.int-division`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
