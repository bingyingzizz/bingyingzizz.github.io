# 积分得到的函数绝对连续且规范有界变差　`cor.integral-is-ac-nbv`
$f \in L^{1}(m) \implies F(x) = \int_{-\infty}^{x} f$ 绝对连续且规范有界变差；反之亦然
layer 41 · 推论 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=cor.integral-is-ac-nbv)　·　[节点索引](../index.md)

所属主题 · [规范有界变差函数](./def.nbv.md)

设 $m$ 为实轴 Borel 族上的 Lebesgue 测度，以下取复值可积函数。

**(1)** 若 $f \in L^1(m)$，则

$$F(x) := \int_{-\infty}^{x} f(t) dt$$

属于 $AC \cap NBV$，且 $F' = f$ 几乎处处。

**(2)** 反之，若 $F \in NBV$ 且绝对连续，则 $F' \in L^1(m)$ 且

$$F(x) = \int_{-\infty}^{x} F'(t) dt$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.integral-is-ac-nbv.2.md)

refs: Folland, Real Analysis, 2nd ed., Corollary 3.33, p. 105

## 说明
**归一化有界变差函数**绝对连续，当且仅当它是某个 $L^{1}$ 函数从负无穷到变上限的积分。

这个 $L^{1}$ 函数可取为原函数的几乎处处导数。积分记号中的 $dt$ 是 $dm(t)$ 的简写。

引用：`cor.integral-is-ac-nbv`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
