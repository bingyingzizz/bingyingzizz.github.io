# 有限积分的正值集 σ-有限　`prop.finite-integral-positive-set`
非负可积函数的正值集是 σ-有限集
layer 29 · 命题 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=prop.finite-integral-positive-set)　·　[节点索引](../index.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $f\in L^+$ 且 $\int f<\infty$。则 $\{x:f(x)>0\}$ 是 σ-有限集（即它是可数个有限测度集之并）。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.L1-support-sigma-finite`](../nodes/prop.L1-support-sigma-finite.md) L¹ 函数的支撑 σ-有限

- …另有出边，续页见 [第 5 页](./prop.finite-integral-positive-set.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.finite-integral-positive-set.2.md)

refs: Folland, Real Analysis, Prop. 2.20

## 说明
这里的正值集只要求能被可数个有限测度集覆盖。它本身未必有有限测度，例如实轴上的 $e^{-|x|}$ 处处为正且积分有限。

引用：`prop.finite-integral-positive-set`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
