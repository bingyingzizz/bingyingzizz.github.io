# 测地线的局部存在唯一性　`prop.geodesic-existence`
测地线的局部存在唯一性
layer 34 · 命题 · 内蕴几何 · 微分几何
[在星图里打开](../#n=prop.geodesic-existence)　·　[节点索引](../index.md)

所属主题 · [测地线](./def.geodesic.md)

在光滑 $n$ 维黎曼流形 $S$ 上，给定 $p\in S$ 和 $v\in T_pS$，存在 $\varepsilon>0$ 与唯一的测地线 $\gamma_v:(-\varepsilon,\varepsilon)\to S$ 使 $\gamma_v(0)=p$ 且 $\dot\gamma_v(0)=v$。

解光滑依赖于初值。对每个 $c\in\mathbb R$，在两边均有定义的公共初始区间上，
$$\gamma_{cv}(t)=\gamma_v(ct).$$

速率在测地线的定义区间上恒等于初速度的模。特别地，初速度为零时曲线为常值。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.geodesic-existence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.geodesic-existence.4.md)

refs: Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes, Theorem 14.8, Proposition 15.1

> 说明见 `notes/prop.geodesic-existence.md`

引用：`prop.geodesic-existence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
