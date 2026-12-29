# 紧 Hausdorff 上 Čech 就是上同调　`prop.chaus-cech-eq-h`
紧 Hausdorff：$\check{H}^{n}(X, M) = H^{n}(X, M)$
layer 51 · 命题 · 层上同调 · 同调代数+拓扑学
[在星图里打开](../#n=prop.chaus-cech-eq-h)　·　[节点索引](../index.md)

设 $X$ 是**紧 Hausdorff** 空间，$M$ 是 $X$ 上的阿贝尔层（开集景上的层）。则对一切 $n \ge 0$，

$$\check{H}^{n}(X, M) \cong H^{n}(X, M).$$

更一般地，若 $P$ 是阿贝尔预层且 $P(\emptyset) = 0$，则 $\check{H}^{n}(X, P) \cong H^{n}(X, P^{\sharp})$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.chaus-cech-eq-h.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.chaus-cech-eq-h.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Proposition 7.3.11, p. 141（层版本，预层版本由下述仿紧空间比较定理推出）

## 说明
比较同构涉及对开覆盖的细化取滤过余极限。任意给定的有限开覆盖并不一定是无环覆盖，例如仅由整个圆周组成的覆盖对常值整数层就不是无环覆盖。

引用：`prop.chaus-cech-eq-h`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
