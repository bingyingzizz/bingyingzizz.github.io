# Euclid 引理与素数的乘积判据　`lem.euclid-prime-divisor`
Euclid 引理与素数的乘积判据
layer 19 · 命题 · 整除与同余 · 数论
[在星图里打开](../#n=lem.euclid-prime-divisor)　·　[节点索引](../index.md)

所属主题 · [素数](./def.prime.md)

设整数 $p>1$。则 $p$ 是素数当且仅当对任意整数 $a,b$，若 $p\mid ab$，必有 $p\mid a$ 或 $p\mid b$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.euclid-prime-divisor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.euclid-prime-divisor.3.md)

refs: 华罗庚《数论导引》第一章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lemma 5.3 and Exercise 5.4, p. 27（素数整除乘积；逆向见此处证明）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
对 $p>1$，它在整环 $\mathbb Z$ 中不是零元也不是单位，故右侧乘积判据正是 `def.prime-element` 的定义。本引理证实正整数素数定义与整环素元定义在这一范围内一致，并不声称任意整环中的不可约元都是素元。

引用：`lem.euclid-prime-divisor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
