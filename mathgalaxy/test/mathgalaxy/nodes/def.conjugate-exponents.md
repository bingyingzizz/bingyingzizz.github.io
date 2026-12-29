# 共轭指数　`def.conjugate-exponents`
共轭指数
layer 20 · 定义 · L^p 空间 · 实变函数+数学分析
[在星图里打开](../#n=def.conjugate-exponents)　·　[节点索引](../index.md)

设 $1 \le p \le \infty$。称 $q$ 是 $p$ 的**共轭指数**，当且仅当

$$\frac{1}{p} + \frac{1}{q} = 1$$

（约定 $1/\infty = 0$，于是 $p = 1$ 对应 $q = \infty$，$p = \infty$ 对应 $q = 1$。）

## 它能推出什么 / 谁在用它
- 被 [`prop.bounded-functional-gives-lq`](../nodes/prop.bounded-functional-gives-lq.md) 积分泛函的有界性判据 用

- …另有出边，续页见 [第 3 页](./def.conjugate-exponents.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.conjugate-exponents.2.md)

refs: Folland, Real Analysis, 2nd ed., §6.1, pp. 182, 184（Hölder 不等式与端点约定）

## 说明
共轭关系对称，指数二与自身共轭。配对给出的泛函见 `def.duality-map`，表示定理的端点限制见 `thm.riesz-sigma-finite` 和 `ex.linf-dual-strict`。

引用：`def.conjugate-exponents`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
