# 图的态射　`def.graph-morphism`
图的态射
layer 5 · 定义 · 范畴与图 · 范畴论
[在星图里打开](../#n=def.graph-morphism)　·　[节点索引](../index.md)

从有向图$(V, E, s, t)$ 到有向图 $(V', E', s', t')$ 的**态射**是一对函数

$$\varphi_1 : V \to V', \qquad \varphi_2 : E \to E'$$

使得下面两个方块都交换：

$$s' \circ \varphi_2 = \varphi_1 \circ s, \qquad t' \circ \varphi_2 = \varphi_1 \circ t$$

也就是说：$\varphi_1$ 把一条边的起点送到这条边的像的起点，把终点送到终点。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.graph-morphism.2.md)

refs: M. Barr and C. Wells, Category Theory Lecture Notes for ESSLLI (1999), §1.2, Definition 1.2.1, p. 2；S. Mac Lane, Categories for the Working Mathematician, 2nd ed. (Springer, 1998), Ch. II §7, p. 48 (graph morphisms)

## 说明
图态射只要求顶点映射、边映射与起点、终点映射相容。它可以把两个不同顶点映到同一个顶点，此时连接这两个顶点的边映成自环。

引用：`def.graph-morphism`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
