# 重分网径估计　`lem.subdivision-mesh`
重心重分保持几何实现并缩小网径
layer 23 · 引理 · 同调群 · 拓扑学
[在星图里打开](../#n=lem.subdivision-mesh)　·　[节点索引](../index.md)

所属主题 · [重心重分](./def.barycentric-subdivision.md)

给有限非空的 $d$ 维单纯复形 $K$ 作欧氏分片仿射实现。网径是各单形直径的最大值。将重分顶点送到相应面的重心并逐片仿射延拓，得到同胚 $|K^{(1)}|\to |K|$。按原空间中的距离计算，
$$\operatorname{mesh}(K^{(1)})\le\frac{d}{d+1}\operatorname{mesh}(K).$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.de-rham`](../nodes/thm.de-rham.md) de Rham 定理
- ⇒ [`lem.small-chains`](../nodes/lem.small-chains.md) 小链定理

- …另有出边，续页见 [第 3 页](./lem.subdivision-mesh.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.subdivision-mesh.2.md)

refs: A. Hatcher, Algebraic Topology, §2.1, pp. 120–121（重分与直径估计）

引用：`lem.subdivision-mesh`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
