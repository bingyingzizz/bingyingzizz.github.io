# 正弦调和级数部分和的全局一致界　`lem.sine-harmonic-partial-bound`
正弦调和级数部分和的全局一致界
layer 38 · 引理 · Riemann 积分 · 数学分析
[在星图里打开](../#n=lem.sine-harmonic-partial-bound)　·　[节点索引](../index.md)

所属主题 · [级数收敛](./def.series.md)

对所有 $t\in\mathbb R$ 和正整数 $N$，有
$$\left|q_N(t)\right|=\left|\sum_{1\le |n|\le N}\frac{e^{int}}n\right|=2\left|\sum_{n=1}^N\frac{\sin(nt)}n\right|\le\pi+4.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.sine-harmonic-partial-bound.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.sine-harmonic-partial-bound.4.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 3, §2.2, pp. 84–86, especially Lemma 2.3 and its proof on p. 85（原书证明部分和一致有界。此处用反正切算出 Abel 平均的模至多为 π，再将引理的误差界 2M 取 M = 2，得到 π + 4）

引用：`lem.sine-harmonic-partial-bound`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
