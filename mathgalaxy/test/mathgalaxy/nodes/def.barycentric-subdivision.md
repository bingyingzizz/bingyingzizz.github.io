# 重心重分　`def.barycentric-subdivision`
重心重分：把单纯形再切细
layer 22 · 定义 · 同调群 · 拓扑学
[在星图里打开](../#n=def.barycentric-subdivision)　·　[节点索引](../index.md)

相关性质与结果 · [重分网径估计](./lem.subdivision-mesh.md) · [重分实现同胚](./lem.subdivision-realization.md)

设 $K$ 是单纯复形。$K$ 的**一阶重心重分** $K^{(1)}$ 的顶点是 $K$ 的所有非空单纯形 $\sigma$ 的重心 $\hat\sigma$；$\hat\sigma_{0}, \ldots, \hat\sigma_{p}$ 张成 $K^{(1)}$ 的一个 $p$-单纯形，当且仅当

$$\sigma_{0} \subset \sigma_{1} \subset \cdots \subset \sigma_{p}$$

是 $K$ 中的严格链。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.barycentric-subdivision.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.barycentric-subdivision.3.md)

refs: A. Hatcher, Algebraic Topology, §2.1, pp. 119–121

## 说明
原顶点仍是重分顶点。有限复形重分后的实现同胚见 `lem.subdivision-realization`，网径估计见 `lem.subdivision-mesh`。

引用：`def.barycentric-subdivision`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
