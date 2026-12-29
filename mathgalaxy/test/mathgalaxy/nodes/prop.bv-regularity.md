# 有界变差函数的正则性　`prop.bv-regularity`
有界变差函数的单侧极限都存在、不连续点可数、几乎处处可导
layer 41 · 命题 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=prop.bv-regularity)　·　[节点索引](../index.md)

所属主题 · [有界变差函数](./def.bounded-variation.md)

设 $F\in BV$。则

**(a)** 实部、虚部各自在每点的有限左右极限及有限两端极限 $F(\pm\infty)$ 都存在。

**(b)** 间断点至多可数。

**(c)** 令 $G(x)=F(x+)$，则 $F$ 与 $G$ 几乎处处可导，且 $F'=G'$ 几乎处处成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.bv-regularity.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §§7.1.6–7.1.8, p. 42（间断点与单侧极限）；Folland, Real Analysis, Theorem 3.27

## 说明
复值函数的单侧极限均按实部和虚部分别取，等价于用复数的模检验极限。间断也可能是可去的。例如 $F=\mathbf1_{\{0\}}$ 的全变差为 $2$，在原点的两个单侧极限都是零，函数值却为一。

引用：`prop.bv-regularity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
