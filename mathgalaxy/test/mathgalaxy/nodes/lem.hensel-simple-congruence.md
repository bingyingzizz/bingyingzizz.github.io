# Hensel 引理：单根逐级提升　`lem.hensel-simple-congruence`
Hensel 引理：单根逐级提升
layer 19 · 引理 · 整除与同余 · 数论
[在星图里打开](../#n=lem.hensel-simple-congruence)　·　[节点索引](../index.md)

设 $p$ 为素数，$f=\sum_i c_iX^i\in\mathbb Z[X]$，在整数多项式环中直接计算其形式导数 $f'=\sum_{i\ge1}ic_iX^{i-1}$。设 $a\in\mathbb Z$ 满足 $f(a)\equiv0\pmod p$ 且 $f'(a)\not\equiv0\pmod p$。对每个整数 $n\ge1$，存在唯一模 $p^n$ 的剩余类 $a_n$ 满足 $a_n\equiv a\pmod p$ 和 $f(a_n)\equiv0\pmod{p^n}$。这些剩余类相容，即 $a_{n+1}\equiv a_n\pmod{p^n}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.hensel-simple-congruence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./lem.hensel-simple-congruence.5.md)

refs: Keith Conrad, Hensel’s Lemma, Theorem 2.1 and Remark 2.3, pp. 1–3

## 说明
从有限层的相容根得到 p 进整数环中真正的根，见 `thm.hensel-p-adic-simple-root`。本条只是整数系数的有限层提升。

引用：`lem.hensel-simple-congruence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
