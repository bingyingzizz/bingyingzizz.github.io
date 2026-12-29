# Gauss 卷积的频率积分公式　`prop.fourier-gaussian-regularization`
Gauss 卷积的频率积分公式
layer 42 · 命题 · Fourier 分析 · 实变函数
[在星图里打开](../#n=prop.fourier-gaussian-regularization)　·　[节点索引](../index.md)

所属主题 · [Schwartz 函数的 Fourier 变换](./def.fourier-transform-schwartz.md)

令 $K_\delta(t)=\delta^{-1/2}e^{-\pi t^2/\delta}$。若 $f\in\mathcal S(\mathbb R)$，则对 $\delta>0$ 和 $x\in\mathbb R$，
$$ (f*K_\delta)(x)=\int_{\mathbb R}\hat f(\xi)e^{-\pi\delta\xi^2}e^{2\pi ix\xi}\,d\xi.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.fourier-gaussian-regularization.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./prop.fourier-gaussian-regularization.6.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Corollary 1.5, p. 139, Proposition 1.8, pp. 140–141, and proof of Theorem 1.9, p. 141（先平移再应用原书零点处的 Gauss 正则化等式，保留正参数）

引用：`prop.fourier-gaussian-regularization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
