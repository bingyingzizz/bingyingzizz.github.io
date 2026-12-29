# Bézout 恒等式　`thm.bezout`
Bézout：最大公因数是整系数组合
layer 18 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.bezout)　·　[节点索引](../index.md)

设 $a, b \in \mathbb{Z}$ 不全为零，$d = \gcd(a, b)$。则存在 $u, v \in \mathbb{Z}$ 使

$$u a + v b = d .$$

更一般地，$\{\, ua + vb : u, v \in \mathbb{Z} \,\} = d\,\mathbb{Z}$，故 $d$ 是最小的正整系数组合。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.order-of-power`](../nodes/prop.order-of-power.md) 幂的阶与循环群的生成元

- …另有出边，续页见 [第 4 页](./thm.bezout.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.bezout.2.md)

refs: 华罗庚《数论导引》第一章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Proposition 3.7, pp. 18–19, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
取 $d=1$ 得到互素判据，两个整数互素当且仅当 $1$ 是它们的整系数组合。一次同余方程的解集见 `prop.linear-congruence`。

引用：`thm.bezout`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
