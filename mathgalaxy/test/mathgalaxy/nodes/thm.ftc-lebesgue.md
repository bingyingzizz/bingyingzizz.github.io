# 微积分基本定理（Lebesgue 版）　`thm.ftc-lebesgue`
以下几条等价 —— 绝对连续、是 $L^{1}$ 函数的积分、导数的积分还原
layer 41 · 定理 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=thm.ftc-lebesgue)　·　[节点索引](../index.md)

设有限实数 $a\le b$，$F:[a,b]\to\mathbb C$。下列三条等价。若 $a=b$，三条均自动成立；否则导数在内点讨论、端点不影响积分。

**(a)** $F$ 在 $[a,b]$ 上绝对连续。

**(b)** 存在 $f\in L^1([a,b])$，使得对每个 $x\in[a,b]$ 都有 $F(x)-F(a)=\int_a^x f(t)\,dt$。

**(c)** $F$ 几乎处处可导，$F'\in L^1([a,b])$，且对每个 $x\in[a,b]$ 都有 $F(x)-F(a)=\int_a^x F'(t)\,dt$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.ftc-lebesgue.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §7.3.6, p. 46；Folland, Real Analysis, 2nd ed., Theorem 3.35, p. 106

## 说明
积分恒等式要求逐点成立。例如把零函数在一个内点改为一，导数仍几乎处处为零，积分恒等式只在该点失效，函数却已不连续。

引用：`thm.ftc-lebesgue`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
