# 整系数首一多项式的有理首一因子是整系数的　`lem.monic-factor-integer`
整系数首一多项式在有理数域上的首一因子分解自动是整系数分解
layer 21 · 引理 · 多项式与因式分解 · 抽象代数
[在星图里打开](../#n=lem.monic-factor-integer)　·　[节点索引](../index.md)

设 $f\in\mathbb Z[x]$ 首一，$f=gh$，其中 $g,h\in\mathbb Q[x]$ 首一。则 $g,h\in\mathbb Z[x]$。

## 它能推出什么 / 谁在用它
- ⇒ [`lem.unity-root-coprime-powers`](../nodes/lem.unity-root-coprime-powers.md) 互素次幂保持单位根的有理极小多项式

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.monic-factor-integer.2.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, Proposition 1.14, p. 12

## 说明
首一条件不能直接删去。例如 $x=(2x)\cdot(1/2)$ 是有理系数分解，其中第二个因子不在整数多项式环中。

引用：`lem.monic-factor-integer`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
