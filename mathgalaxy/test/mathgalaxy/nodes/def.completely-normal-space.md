# 完全正规空间　`def.completely-normal-space`
完全正规空间（T5）：连子空间都正规
layer 6 · 定义 · 分离公理 · 拓扑学
[在星图里打开](../#n=def.completely-normal-space)　·　[节点索引](../index.md)

相关性质与结果 · [完全正规空间的分离集判据](./prop.completely-normal-separated.md)

若拓扑空间 $X$ 的每个子空间都是正规空间，就称 $X$ **完全正规**。

若 $A,B\subseteq X$ 满足 $\overline A\cap B=A\cap\overline B=\emptyset$，就称 $A,B$ 为一对**分离集**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.completely-normal-space.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.completely-normal-space.4.md)

refs: Munkres, Topology；Engelking, General Topology, Ch. 1 §1.5

## 说明
两个不交闭集是分离集，反过来分离集不必闭。例如实直线上的 $(0,1)$ 与 $(1,2)$ 是分离集，闭包却有公共点 $1$。用分离集刻画完全正规性时还需单点闭，见 `prop.completely-normal-separated`。

引用：`def.completely-normal-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
