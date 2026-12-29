# 全纯函数的平均值公式　`prop.holomorphic-mean-value`
全纯函数在圆心的值等于圆周平均值
layer 41 · 命题 · 共形映射与正规族 · 复变函数
[在星图里打开](../#n=prop.holomorphic-mean-value)　·　[节点索引](../index.md)

设 $f$ 在开集 $U\subseteq\mathbb C$ 上全纯，$r>0$，闭圆盘 $\overline{B(z_0,r)}$ 包含于 $U$。则
$$f(z_0)=\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{i\theta})\,\mathrm d\theta.$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.max-modulus`](../nodes/thm.max-modulus.md) 最大模原理

- …另有出边，续页见 [第 3 页](./prop.holomorphic-mean-value.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.holomorphic-mean-value.2.md)

refs: L. V. Ahlfors, Complex Analysis, 3rd ed. (1979), Ch. 4 §3.4, p. 134, formula (34)

## 说明
两端取实部，得到全纯函数实部的圆周均值公式。一般调和函数的情形见 `thm.harmonic-mean-value`。

引用：`prop.holomorphic-mean-value`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
