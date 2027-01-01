# Schwartz 函数的 Fourier 变换　`def.fourier-transform-schwartz`
Schwartz 函数的 Fourier 变换（归一化 $\exp(-2\pi ix\xi)$）
layer 26 · 定义 · Fourier 分析 · 实变函数
[在星图里打开](../#n=def.fourier-transform-schwartz)　·　[节点索引](../index.md)

> 主题与特例见 [第 2 页](./def.fourier-transform-schwartz.2.md)

对 $f\in\mathcal S(\mathbb R)$，其 **Fourier 变换** $\hat f:\mathbb R\to\mathbb C$ 为

$$\hat f(\xi)=\int_{\mathbb R}f(x)\,e^{-2\pi i x\xi}\,dx,\qquad \xi\in\mathbb R,$$

积分取 Lebesgue 积分；积分对每个 $\xi$ 绝对收敛由 `prop.fourier-transform-well-defined` 保证。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 4 页](./def.fourier-transform-schwartz.4.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./def.fourier-transform-schwartz.6.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, §1.2, p. 134（原书在具有适度衰减的函数类上定义，此处限制到 Schwartz 空间）

> 说明见 `notes/def.fourier-transform-schwartz.md`

引用：`def.fourier-transform-schwartz`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
