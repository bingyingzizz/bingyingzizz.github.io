# 均值公式刻画调和函数　`thm.mean-value-characterization`
满足圆周均值公式的连续函数调和
layer 48 · 定理 · 调和函数 · 复变函数
[在星图里打开](../#n=thm.mean-value-characterization)　·　[节点索引](../index.md)

设 $u$ 是平面区域 $\Omega$ 上的连续实值函数。若对每个含于 $\Omega$ 的闭圆盘 $\overline{B(a, r)}$ 都有

$$u(a) = \frac{1}{2\pi}\int_0^{2\pi} u(a + r e^{i\theta})\,\mathrm{d}\theta,$$

则 $u$ 在 $\Omega$ 上调和。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.mean-value-characterization.2.md)

refs: Ahlfors, Complex Analysis, 3rd ed. (1979), Ch. 6 §3.1, Theorem 6, p. 242

## 说明
假设中没有要求 $u$ 可微，二阶偏导数存在且连续是结论的一部分。反方向是调和函数的均值性质，两者合起来说明，区域上的连续实值函数调和，当且仅当它满足圆周均值公式。

引用：`thm.mean-value-characterization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
