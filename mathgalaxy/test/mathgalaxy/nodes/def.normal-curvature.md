# 法曲率　`def.normal-curvature`
法曲率
layer 30 · 定义 · 曲面论 · 微分几何
[在星图里打开](../#n=def.normal-curvature)　·　[节点索引](../index.md)

一般概念 · [Rayleigh 商](./def.rayleigh-quotient.md)

设 $v \in T_{p}U$，$v \ne 0$。$v$ 方向的**法曲率**是

$$k_{n}(v) := \frac{II(v,v)}{I(v,v)} .$$

若改用切平面上的向量 $V = \mathrm{d}r(v)$ 写（$V \ne 0$），就是 $W$ 的 Rayleigh 商：

$$k_{n}(V) = \frac{\langle W(V), V\rangle}{\langle V, V\rangle}.$$

两种写法由 $\mathrm{d}r$ 的线性同构等同，$k_{n}$ 只依赖方向（零次齐次）。$k_{n} = 0$ 的方向叫**渐近方向**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.normal-curvature.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.normal-curvature.3.md)

refs: M. P. do Carmo, Differential Geometry of Curves and Surfaces (Prentice-Hall, 1976), §3-2, Definition 3, pp. 141–142；L. W. Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes (GTM 275), §5.3, Propositions 5.4–5.5

> 说明见 `notes/def.normal-curvature.md`

引用：`def.normal-curvature`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
