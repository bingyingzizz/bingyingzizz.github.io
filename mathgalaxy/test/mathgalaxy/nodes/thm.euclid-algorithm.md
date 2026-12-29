# 辗转相除法　`thm.euclid-algorithm`
Euclid 算法：余数严格下降，必停
layer 18 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.euclid-algorithm)　·　[节点索引](../index.md)

设 $a, b \in \mathbb{Z}$ 不全为零。先取绝对值（$a, b$ 可为负）；$b = 0$ 时直接返回 $|a|$，否则置 $r_{-1} = |a|$、$r_{0} = |b|$，反复做带余除法

$$r_{i-1} = q_{i}\, r_{i} + r_{i+1}, \qquad 0 \le r_{i+1} < r_{i} .$$

余数严格下降，故存在 $n$ 使 $r_{n+1} = 0$；此时 $r_{n} = \gcd(a, b)$，且 $r_{n}$ 可写成 $u a + v b$（$u, v \in \mathbb{Z}$）：把每步的余数逐次回代即得。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.euclid-algorithm.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.euclid-algorithm.3.md)

refs: 华罗庚《数论导引》第一章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lecture 3, pp. 16–18（辗转相除与停机；负数先取绝对值）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

> 说明见 `notes/thm.euclid-algorithm.md`

引用：`thm.euclid-algorithm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
