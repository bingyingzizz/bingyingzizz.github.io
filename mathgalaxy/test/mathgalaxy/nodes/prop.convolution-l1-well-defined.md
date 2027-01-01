# L¹ 卷积的几乎处处存在性与范数估计　`prop.convolution-l1-well-defined`
L¹ 卷积的几乎处处存在性与范数估计
layer 37 · 命题 · Fourier 分析 · 实变函数+数学分析
[在星图里打开](../#n=prop.convolution-l1-well-defined)　·　[节点索引](../index.md)

设 $f,g\in L^1(\mathbb R)$。则

$$\int_{\mathbb R}|f(t)g(x-t)|\,dt<\infty$$

对 Lebesgue 几乎处处的 $x$ 成立。由点态卷积积分得到的函数（在异常零测集上补零）确定一个与代表元无关的 $L^1(\mathbb R)$ 元素 $f*g$，且

$$\|f*g\|_1\le\|f\|_1\|g\|_1.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.convolution-l1-well-defined.2.md)

refs: R. Weikard, Real Analysis, MA 645/646 (2024), §§3.2.4–3.2.5, pp. 23–24 (Tonelli and Fubini; application to Borel representatives here)；E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, formula (7), p. 139 (Schwartz formula; L¹ result proved here)

> 说明见 `notes/prop.convolution-l1-well-defined.md`

引用：`prop.convolution-l1-well-defined`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
