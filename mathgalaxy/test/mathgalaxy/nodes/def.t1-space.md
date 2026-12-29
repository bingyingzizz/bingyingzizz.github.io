# T1 空间　`def.t1-space`
T1 空间（Fréchet）：单点是闭集
layer 4 · 定义 · 分离公理 · 拓扑学
[在星图里打开](../#n=def.t1-space)　·　[节点索引](../index.md)

相关性质与结果 · [T₁ 空间的等价判据](./prop.t1-criteria.md)

若拓扑空间 $X$ 的每个单点集都闭，则称 $X$ 是 **$T_1$ 空间**（也称 Fréchet 空间）。

## 为什么成立（入边，证明在 proofs/）
- [`def.hausdorff`](../nodes/def.hausdorff.md) Hausdorff 空间：将单点补集写成开集之并　[proofs/imp.t2-t1.md](../proofs/imp.t2-t1.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.t1-space.3.md)

refs: Munkres, Topology；Engelking, General Topology, Ch. 1 §1.5

- …另有入边，续页见 [第 2 页](./def.t1-space.2.md)

## 说明
等价条件见 `prop.t1-criteria`。$T_1$ 允许分开两点的两个开邻域相交，Hausdorff 条件要求能选到不交的开邻域。

泛函分析中也有同名的 Fréchet 空间，指可用平移不变的完备度量给出拓扑的局部凸空间，含义与此处的分离条件不同。

引用：`def.t1-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
