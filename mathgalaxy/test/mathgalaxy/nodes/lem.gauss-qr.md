# Gauss 引理（二次剩余）　`lem.gauss-qr`
Gauss 引理：$\left(\frac{a}{p}\right) = (-1)^{\mu}$
layer 23 · 引理 · 二次剩余与原根 · 数论
[在星图里打开](../#n=lem.gauss-qr)　·　[节点索引](../index.md)

设 $p$ 是奇素数，$a$ 为整数且 $p \nmid a$。考虑 $a, 2a, \cdots, \frac{p-1}{2}a$，把它们各自换成模 $p$ 的最小正剩余（落在 $1, \cdots, p-1$），设其中有 $\mu$ 个大于 $\frac{p}{2}$。则

$$\left(\frac{a}{p}\right) = (-1)^{\mu} .$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.quadratic-reciprocity`](../nodes/thm.quadratic-reciprocity.md) 二次互反律

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.gauss-qr.2.md)

refs: 华罗庚《数论导引》第三章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lemma 22.1, pp. 118–119, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

> 说明见 `notes/lem.gauss-qr.md`

引用：`lem.gauss-qr`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
