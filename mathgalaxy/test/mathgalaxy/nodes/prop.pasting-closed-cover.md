# 有限闭覆盖的粘贴引理　`prop.pasting-closed-cover`
在有限个闭集上连续且彼此相容的映射可以拼成连续映射
layer 6 · 命题 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=prop.pasting-closed-cover)　·　[节点索引](../index.md)

所属主题 · [连续映射](./def.continuous-map.md)

设拓扑空间 $X$ 是有限个闭子集 $A_1,\ldots,A_n$ 的并，各 $A_k$ 取子空间拓扑，$Y$ 是拓扑空间。若映射 $f_k:A_k\to Y$ 都连续，且对任意 $k,l$，$f_k$ 与 $f_l$ 在 $A_k\cap A_l$ 上相等，则存在唯一映射 $f:X\to Y$，使每个 $f|_{A_k}=f_k$，并且 $f$ 连续。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.pasting-closed-cover.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.pasting-closed-cover.4.md)

refs: J. R. Munkres, Topology, 2nd ed., §18, Theorem 18.3, pp. 108–109（两个闭集的情形）；Exercise 9(a), p. 112（有限个闭集的情形，为习题，证明由图内给出）

> 说明见 `notes/prop.pasting-closed-cover.md`

引用：`prop.pasting-closed-cover`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
