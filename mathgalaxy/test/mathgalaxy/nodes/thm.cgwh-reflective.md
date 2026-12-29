# 弱 Hausdorff 紧生成空间是紧生成空间的反射子范畴　`thm.cgwh-reflective`
紧生成的弱 Hausdorff 空间是反射子范畴
layer 34 · 定理 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=thm.cgwh-reflective)　·　[节点索引](../index.md)

紧生成的**弱 Hausdorff** 空间构成的范畴 $\mathrm{CGWH}$ 是 $\mathrm{CG}$（紧生成空间）的**反射**子范畴。

反射是

$$h : X \longmapsto X/R,$$

其中 $R$ 是 $X$ 上**在 $k(X\times X)$ 中闭的最小等价关系**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cgwh-reflective.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 2.40, p. 55

## 说明
在同一底集上取所有 $k$-闭等价关系的交。计算小余极限时先在紧生成空间中取余极限，再施加反射；小极限则仍为紧生成空间范畴中的极限（由 `prop.reflective-limits`），因此普通拓扑极限再作 $k$-化。

引用：`thm.cgwh-reflective`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
