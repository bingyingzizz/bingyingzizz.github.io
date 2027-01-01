# 离散族　`def.discrete-family`
离散的集合族
layer 4 · 定义 · 仿紧与单位分解 · 拓扑学
[在星图里打开](../#n=def.discrete-family)　·　[节点索引](../index.md)

一般概念 · [局部有限族](./def.locally-finite-family.md)

$X$ 的一族子集 $\mathcal{A} = \{ A_{s} \}_{s \in S}$ 叫**离散的**，如果每个点都有**开邻域**至多与**一个**成员相交：对每个 $x \in X$ 都存在开集 $U \ni x$，使

$$\#\{\, s \in S : U \cap A_{s} \ne \emptyset \,\} \le 1.$$

例如实线上的整数单点族是离散族，每个半径小于 $1/2$ 的开区间至多遇到一个整数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.discrete-family.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.discrete-family.3.md)

refs: J. R. Munkres, Topology (2nd ed.), §40, Exercise 5, p. 252 (locally discrete collections), https://math.ucr.edu/~res/math205B-2018/Munkres%20-%20Topology.pdf；R. Engelking, General Topology (revised ed.), §1.1, p. 16 (definition)

> 说明见 `notes/def.discrete-family.md`

引用：`def.discrete-family`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
