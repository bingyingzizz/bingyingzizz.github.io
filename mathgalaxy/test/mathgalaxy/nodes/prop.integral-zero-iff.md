# 积分为零 ⟺ 几乎处处为零　`prop.integral-zero-iff`
$\int f = 0 \iff f = 0 \text{a.e.}$
layer 29 · 命题 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=prop.integral-zero-iff)　·　[节点索引](../index.md)

所属主题 · [非负函数的积分](./def.integral-nonneg.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $f \in L^+$。则

$$\int f d\mu = 0 \iff f = 0 \mu-\text{a.e.}$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.integrals-equal-iff`](../nodes/prop.integrals-equal-iff.md) 何时两个函数积分处处相同

- …另有出边，续页见 [第 4 页](./prop.integral-zero-iff.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integral-zero-iff.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.1.9(3), p. 3；Folland, Real Analysis, Prop. 2.16

## 说明
积分为零只能推出几乎处处为零。例如实轴上单点集的示性函数积分为零，却在该点取一。

引用：`prop.integral-zero-iff`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
