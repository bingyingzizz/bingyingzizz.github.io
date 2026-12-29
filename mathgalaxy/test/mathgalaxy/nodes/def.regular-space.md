# 正则空间　`def.regular-space`
正则空间 = $T_{3} + T_{1}$
layer 5 · 定义 · 分离公理 · 拓扑学
[在星图里打开](../#n=def.regular-space)　·　[节点索引](../index.md)

相关性质与结果 · [T₃ 空间中 T₀ 与 T₁ 等价](./prop.t3-t0-regular.md)

同时满足 $T_3$ 和 $T_1$ 的拓扑空间称为**正则空间**。也就是说，单点集闭，且点与不含该点的闭集可用不交开集分离。

## 它能推出什么 / 谁在用它
- 被 [`thm.michael-paracompact`](../nodes/thm.michael-paracompact.md) Michael 仿紧判别法 用

- …另有出边，续页见 [第 3 页](./def.regular-space.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.regular-space.2.md)

refs: Munkres, Topology, 2nd ed., §31, p. 195（regular，先要求单点闭）；Engelking, General Topology, Ch. 1 §1.5

## 说明
单点闭使点与闭集的分离条件也适用于两个不同点。正则空间因此是 Hausdorff 空间。在 $T_3$ 之外只要求 $T_0$，得到的仍是正则空间，见 `prop.t3-t0-regular`。

引用：`def.regular-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
