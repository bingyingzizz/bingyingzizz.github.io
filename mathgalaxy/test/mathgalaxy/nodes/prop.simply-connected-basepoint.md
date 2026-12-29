# 单连通与基点无关　`prop.simply-connected-basepoint`
道路连通空间中基本群的平凡性 与基点选取无关
layer 20 · 命题 · 基本群 · 拓扑学
[在星图里打开](../#n=prop.simply-connected-basepoint)　·　[节点索引](../index.md)

所属主题 · [单连通](./def.simply-connected.md)

设 $X$ 非空且道路连通。则以下两条等价：

(i) 存在 $x_{0} \in X$ 使 $\pi_{1}(X, x_{0}) = 1$；
(ii) 对每个 $x \in X$ 都有 $\pi_{1}(X, x) = 1$。

这说明在非空道路连通空间中，基本群是否平凡与基点的选取无关。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.simply-connected-basepoint.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.simply-connected-basepoint.4.md)

refs: A. Hatcher, Algebraic Topology, §1.1, Proposition 1.5, p. 28

## 说明
空空间没有基点，全称命题却空真。若去掉道路连通性，可取圆周与孤立点的不交并，孤立点处的基本群平凡而圆周上的基本群同构于 $\mathbb Z$。

引用：`prop.simply-connected-basepoint`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
