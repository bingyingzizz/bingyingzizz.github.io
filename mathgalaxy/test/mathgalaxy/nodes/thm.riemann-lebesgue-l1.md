# L¹ 函数的 Riemann–Lebesgue 引理　`thm.riemann-lebesgue-l1`
L¹ 函数的 Riemann–Lebesgue 引理
layer 36 · 定理 · Fourier 分析 · 实变函数+数学分析
[在星图里打开](../#n=thm.riemann-lebesgue-l1)　·　[节点索引](../index.md)

特例 · [Riemann–Lebesgue 引理](./thm.riemann-lebesgue.md)

设 $f\in L^1(\mathbb R)$，Fourier 变换采用归一化 $e^{-2\pi ix\xi}$。则 $\hat f$ 是有界连续函数，并且

$$\lim_{|\xi|\to\infty}\hat f(\xi)=0.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.riemann-lebesgue-l1.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.riemann-lebesgue-l1.4.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, §1.2, p. 134 (moderate-decrease case; here L¹ approximation gives the general case)；Folland, Real Analysis, §§2.3, 7.2 (existing L¹ approximation premise)

## 说明
不要求 Riemann 可积的代表元。闭区间 Riemann 可积函数的振荡积分见 `thm.riemann-lebesgue`。趋于零不能推出 Fourier 反演的逐点公式或 Fourier 级数逐点收敛。

引用：`thm.riemann-lebesgue-l1`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
