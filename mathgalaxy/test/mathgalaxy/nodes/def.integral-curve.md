# 积分曲线　`def.integral-curve`
光滑向量场的积分曲线
layer 28 · 定义 · 向量场与 Lie 结构 · 微分几何
[在星图里打开](../#n=def.integral-curve)　·　[节点索引](../index.md)

设 $M$ 是无边光滑流形，$X$ 是其上的光滑向量场。光滑曲线 $\gamma : J \to M$（$J \subseteq \mathbb{R}$ 开区间）叫 $X$ 的**积分曲线**，如果

$$\dot\gamma(t) = X\bigl(\gamma(t)\bigr)\qquad (t \in J).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.integral-curve.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.integral-curve.3.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., pp. 206–207（积分曲线及坐标方程，这里取开区间上的光滑曲线）；L. W. Tu, An Introduction to Manifolds, 2nd ed., §14.2, pp. 152–154

## 说明
方程要求速度等于给定向量场，任意改变时间参数一般会破坏这个等式。随初值一起变化的积分曲线给出 `def.flow`，局部存在和唯一性见 `thm.flow-local`。

引用：`def.integral-curve`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
