# Schwartz 函数的周期化与整数频率采样　`prop.schwartz-periodization`
Schwartz 函数的周期化与整数频率采样
layer 38 · 命题 · Fourier 分析 · 实变函数
[在星图里打开](../#n=prop.schwartz-periodization)　·　[节点索引](../index.md)

设 $f\in\mathcal S(\mathbb R)$。则 $F(x)=\sum_{n\in\mathbb Z} f(x+n)$ 在每个有界区间上绝对一致收敛，所得函数连续且以 $1$ 为周期。对每个 $m\in\mathbb Z$，
$$\int_0^1F(x)e^{-2\pi imx}\,dx=\hat f(m).$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.poisson-summation-schwartz`](../nodes/thm.poisson-summation-schwartz.md) Poisson 求和公式

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.schwartz-periodization.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, §3, p. 153 and proof of Theorem 3.1, p. 154（紧集上绝对一致收敛、周期为 1 及逐项积分计算整数频率系数）

引用：`prop.schwartz-periodization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
