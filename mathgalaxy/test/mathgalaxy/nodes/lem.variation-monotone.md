# T_F ± F 递增　`lem.variation-monotone`
实值有界变差函数的 $T_F + F$ 与 $T_F - F$ 都递增
layer 21 · 引理 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=lem.variation-monotone)　·　[节点索引](../index.md)

所属主题 · [有界变差函数](./def.bounded-variation.md)

设 $F$ 是**实值**有界变差函数。则 $T_F + F$ 与 $T_F - F$ 都是**递增**函数，即

$$x < y \implies T_F(y)+F(y) \ge T_F(x)+F(x),\qquad T_F(y)-F(y) \ge T_F(x)-F(x) .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.variation-monotone.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.variation-monotone.3.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §7.1.5, p. 42（实值情形）；Folland, Real Analysis, 2nd ed., Lemma 3.26, pp. 102–103

## 说明
这两个递增函数分别控制正向和负向变化。将它们各除以二，便得到实值有界变差函数的 Jordan 分解。

引用：`lem.variation-monotone`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
