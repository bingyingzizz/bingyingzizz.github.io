# 有界变差函数的例子与基本性质　`prop.bv-examples`
有界变差函数的几个例子与封闭性
layer 37 · 命题 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=prop.bv-examples)　·　[节点索引](../index.md)

所属主题 · [有界变差函数](./def.bounded-variation.md)

1. 若 $F : \mathbb{R} \to \mathbb{R}$ **有界递增**，则 $F \in BV$（此时 $T_F = F - F(-\infty)$）。
2. $BV$ 是 $\mathbb{C}$向量空间。
3. 若 $F:\mathbb R\to\mathbb C$ 对实变量可导且 $F'$ 有界，则对一切 $-\infty < a < b < \infty$ 有 $F \in BV([a,b])$。
4. $F(x) = \sin x$：对任何紧区间 $[a,b]$，$F \in BV([a,b])$。
5. $F(x) = \lvert x\rvert^{3/2}\sin(1/x)$（$x \ne 0$），$F(0) = 0$：对任意紧区间 $[a,b]$， $F \in BV([a,b])$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.bv-examples.2.md)

refs: Folland, Real Analysis, §3.5

## 说明
正弦函数在全实轴上变差无穷，因为相邻极值点的增量绝对值都为二。第 (5) 项中振幅与频率的临界关系见 `prop.bv-oscillation`。

引用：`prop.bv-examples`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
