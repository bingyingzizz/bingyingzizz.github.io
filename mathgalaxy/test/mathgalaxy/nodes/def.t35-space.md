# T3.5 空间　`def.t35-space`
T3.5：单点与闭集可由连续函数分开
layer 6 · 定义 · 分离公理 · 拓扑学
[在星图里打开](../#n=def.t35-space)　·　[节点索引](../index.md)

拓扑空间 $X$ 满足 $T_{3.5}$，若对任意闭集 $F$ 与任意 $x\notin F$ 都有连续函数 $f:X\to[0,1]$ 满足 $f(x)=0$ 且 $f|_F\equiv1$。

## 为什么成立（入边，证明在 proofs/）
- [`def.closed-set`](../nodes/def.closed-set.md) 闭集与闭包：用到了定义 闭集与闭包　[proofs/dep.t35-closed.md](../proofs/dep.t35-closed.md)
- [`def.continuous-map`](../nodes/def.continuous-map.md) 连续映射：用到了定义 连续映射　[proofs/dep.t35-cont.md](../proofs/dep.t35-cont.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.t35-space.3.md)

refs: Munkres, Topology；Engelking, General Topology, Ch. 1 §1.5

- …另有入边，续页见 [第 2 页](./def.t35-space.2.md)

## 说明
这个条件本身不要求单点闭。两点集取平凡拓扑时，待分离的闭集只能是空集，取常值零函数即可。

引用：`def.t35-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
