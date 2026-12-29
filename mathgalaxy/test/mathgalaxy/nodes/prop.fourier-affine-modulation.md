# 平移、伸缩与调制的联合 Fourier 公式　`prop.fourier-affine-modulation`
平移、伸缩与调制的联合 Fourier 公式
layer 35 · 命题 · Fourier 分析 · 实变函数
[在星图里打开](../#n=prop.fourier-affine-modulation)　·　[节点索引](../index.md)

所属主题 · [Schwartz 函数的 Fourier 变换](./def.fourier-transform-schwartz.md)

设 $f\in\mathcal S(\mathbb R)$，$a>0$，$b,c\in\mathbb R$。则 $g(x)=e^{-2\pi icx}f(ax+b)$ 也属于 Schwartz 空间，且
$$\hat g(\xi)=a^{-1}e^{2\pi ib(\xi+c)/a}\hat f\bigl((\xi+c)/a\bigr).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.fourier-affine-modulation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.fourier-affine-modulation.4.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Proposition 1.2(i)–(iii), p. 136（原书分别给出平移、调制和正伸缩。此处依次作平移、正伸缩、调制并合写成一式）

引用：`prop.fourier-affine-modulation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
