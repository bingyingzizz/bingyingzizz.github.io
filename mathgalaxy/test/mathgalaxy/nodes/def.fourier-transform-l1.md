# L¹ 函数的 Fourier 变换　`def.fourier-transform-l1`
L¹ 函数的 Fourier 变换
layer 26 · 定义 · Fourier 分析 · 实变函数+数学分析
[在星图里打开](../#n=def.fourier-transform-l1)　·　[节点索引](../index.md)

特例 · [Schwartz 函数的 Fourier 变换](./def.fourier-transform-schwartz.md)

设 $f\in L^1(\mathbb R)$，即关于实轴 Lebesgue 测度绝对可积的复值函数按几乎处处相等取商。定义其 Fourier 变换 $\hat f:\mathbb R\to\mathbb C$ 为

$$\hat f(\xi)=\int_{\mathbb R}f(x)e^{-2\pi ix\xi}\,dx,\qquad \xi\in\mathbb R.$$

积分按 Lebesgue 积分理解，使用任一代表元。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.fourier-transform-l1.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.fourier-transform-l1.3.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, §1.2, p. 134 (moderate decrease in the book; the absolute-integrability argument applies to L¹ here)

> 说明见 `notes/def.fourier-transform-l1.md`

引用：`def.fourier-transform-l1`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
