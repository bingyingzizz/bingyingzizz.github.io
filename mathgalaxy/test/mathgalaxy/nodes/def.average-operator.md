# 平均算子 Aᵣ　`def.average-operator`
平均算子（Averaging Operator $A_{r} f$）
layer 28 · 定义 · 微分定理 · 实变函数+数学分析
[在星图里打开](../#n=def.average-operator)　·　[节点索引](../index.md)

相关性质与结果 · [平均算子联合连续](./lem.average-continuous.md)

设 $f \in L^1_{loc}$，$x \in \mathbb{R}^n$，$r > 0$。定义

$$A_r f(x) := \frac{1}{m(B(x, r))} \int_{B(x, r)} f(y) dy$$

其中 $m$ 是 $\mathbb R^n$ 上的 Lebesgue 测度，$B(x,r)$ 是以 $x$ 为心、$r$ 为半径的欧氏开球；$A_r f(x)$ 是该球上的**平均值**。

## 它能推出什么 / 谁在用它
- 被 [`thm.lebesgue-differentiation`](../nodes/thm.lebesgue-differentiation.md) Lebesgue 微分定理 用

- …另有出边，续页见 [第 4 页](./def.average-operator.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.average-operator.2.md)

refs: G. B. Folland, Real Analysis, 2nd ed., §3.4, p. 96（引理 3.16 前的定义）

> 说明见 `notes/def.average-operator.md`

引用：`def.average-operator`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
