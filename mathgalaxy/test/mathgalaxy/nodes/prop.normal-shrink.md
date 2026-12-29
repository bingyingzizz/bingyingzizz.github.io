# 正规空间的邻域收缩判据　`prop.normal-shrink`
正规空间中闭集的开邻域收缩判据
layer 6 · 命题 · 分离公理 · 拓扑学
[在星图里打开](../#n=prop.normal-shrink)　·　[节点索引](../index.md)

所属主题 · [正规空间](./def.normal-space.md)

设 $X$ 是 $T_1$ 空间。则 $X$ 正规当且仅当对每个闭集 $C$ 及每个包含它的开集 $V$，存在开集 $U$ 满足 $C\subseteq U\subseteq\overline U\subseteq V$。

## 为什么成立（入边，证明在 proofs/）
- [`def.normal-space`](../nodes/def.normal-space.md) 正规空间 + [`prop.closed-closure-laws`](../nodes/prop.closed-closure-laws.md) 闭集运算与闭包的邻域判据：用开邻域的补控制闭包　[proofs/imp.normal-shrink.md](../proofs/imp.normal-shrink.md)

- …另有入边，续页见 [第 2 页](./prop.normal-shrink.2.md)

## 它能推出什么 / 谁在用它
- ⇒ [`lem.urysohn`](../nodes/lem.urysohn.md) Урысон 引理

- …另有出边，续页见 [第 3 页](./prop.normal-shrink.3.md)

refs: Munkres, Topology (2nd ed.), §32

引用：`prop.normal-shrink`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
