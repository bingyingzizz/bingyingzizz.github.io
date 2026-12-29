# 凸集　`def.convex-set`
凸集：包含任意两点之间的整条线段
layer 9 · 定义 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=def.convex-set)　·　[节点索引](../index.md)

相关性质与结果 · [凸集在每一点处星形](./thm.convex-star-shaped-every-point.md) · [凸集的有限凸组合判据](./prop.convex-finite-combinations.md)

设 $V$ 是实向量空间，$C \subseteq V$。称 $C$ 为**凸集**，若对任意 $x, y \in C$、$t \in [0,1]$，

$$(1-t)x + ty \in C.$$

等价地：$C$ 包含任意两点之间的整条线段。

## 为什么成立（入边，证明在 proofs/）
- [`def.vector-space`](../nodes/def.vector-space.md) 向量空间：用到了定义 向量空间　[proofs/e163.definition.md](../proofs/e163.definition.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.convex-set.2.md)

refs: John A. Gubner, ECE 735 Course Notes (2020), §2.5, pp. 19–20

> 说明见 `notes/def.convex-set.md`

引用：`def.convex-set`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
