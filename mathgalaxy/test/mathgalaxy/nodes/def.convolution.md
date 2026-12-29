# Schwartz 函数的卷积　`def.convolution`
两个 Schwartz 函数的卷积
layer 26 · 定义 · Fourier 分析 · 实变函数
[在星图里打开](../#n=def.convolution)　·　[节点索引](../index.md)

相关性质与结果 · [Schwartz 函数的卷积仍是 Schwartz 函数](./prop.convolution-schwartz-closed.md)

对 $f,g\in\mathcal S(\mathbb R)$（复值），其**卷积**为

$$(f*g)(x)=\int_{\mathbb R}f(t)\,g(x-t)\,dt,\qquad x\in\mathbb R,$$

Lebesgue 积分；绝对收敛由 `prop.convolution-well-defined` 保证。

## 它能推出什么 / 谁在用它
- 被 [`prop.convolution-well-defined`](../nodes/prop.convolution-well-defined.md) 卷积良定 用

- …另有出边，续页见 [第 3 页](./def.convolution.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.convolution.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, formula (7), p. 139 and Proposition 1.11(ii), pp. 142–143（原书用变量代换前的另一种写法）

引用：`def.convolution`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
