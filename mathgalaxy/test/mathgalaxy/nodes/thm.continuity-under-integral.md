# 积分号下取极限与参数连续性　`thm.continuity-under-integral`
积分号下取极限与参数连续性
layer 34 · 定理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=thm.continuity-under-integral)　·　[节点索引](../index.md)

设 $(X,\mathcal M,\mu)$ 是测度空间，$f:X\times[a,b]\to\mathbb C$（$-\infty<a<b<\infty$），对每个 $t\in[a,b]$，$f(\cdot,t)$ 都可测且可积。记

$$F(t):=\int_X f(x,t)\,d\mu(x).$$

固定 $t_0\in[a,b]$。若存在非负 $g\in L^1(\mu)$，且对每个 $t$ 有 $|f(\cdot,t)|\le g$ 几乎处处，同时 $f(x,t)\to f(x,t_0)$ 在 $t\to t_0$ 时对几乎处处的 $x$ 成立，则 $F(t)\to F(t_0)$，即 $F$ 在 $t_0$ 连续（区间与复平面都取通常距离）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.continuity-under-integral.2.md)

refs: G. B. Folland, Real Analysis, 2nd ed., Theorem 2.27, p. 56

> 说明见 `notes/thm.continuity-under-integral.md`

引用：`thm.continuity-under-integral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
