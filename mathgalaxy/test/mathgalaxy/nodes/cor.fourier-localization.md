# Riemann 局部化原理　`cor.fourier-localization`
Riemann 局部化原理
layer 40 · 推论 · Riemann 积分 · 数学分析
[在星图里打开](../#n=cor.fourier-localization)　·　[节点索引](../index.md)

设 $f,g$ 是以 $2\pi$ 为周期、在一个周期上 Riemann 可积的函数，且在 $t_0$ 的某个邻域内相等。则 $S_Nf(t_0)-S_Ng(t_0)\to0$。

## 为什么成立（入边，证明在 proofs/）
- [`thm.fourier-series-differentiable-point`](../nodes/thm.fourier-series-differentiable-point.md) 可导点处的 Fourier 级数收敛：对两函数之差用可导点判别　[proofs/imp.fourier-localization.md](../proofs/imp.fourier-localization.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 3, Theorem 2.2, p. 83（Riemann 局部化）

- …另有入边，续页见 [第 2 页](./cor.fourier-localization.2.md)

## 说明
部分和之差只是趋于零，一般并不对有限的 $N$ 恒为零：取支集远离该点而平均值非零的鼓包函数与零函数比较，$N=0$ 时两者就不同。

引用：`cor.fourier-localization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
