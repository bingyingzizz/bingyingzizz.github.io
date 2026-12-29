# 紧开拓扑　`def.compact-open-topology`
紧开拓扑
layer 10 · 定义 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=def.compact-open-topology)　·　[节点索引](../index.md)

设 $X, Y \in \mathbf{Top}$。对每个连续映射 $g : S \to X$（$S$ 紧 Hausdorff）与每个开集 $V \subseteq Y$，令

$$W_{g,V} := \{\, f \in C(X,Y) \;\mid\; \operatorname{Im}(f \circ g) \subseteq V \,\}.$$

$C(X, Y)$（也就是 $\operatorname{Hom}_{\mathbf{Top}}(X, Y)$）上的**紧开拓扑**是以全体 $W_{g,V}$ 为子基生成的拓扑。

## 它能推出什么 / 谁在用它
- 被 [`cor.cg-exponential-adjoint`](../nodes/cor.cg-exponential-adjoint.md) 紧生成空间的指数伴随 用

- …另有出边，续页见 [第 4 页](./def.compact-open-topology.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.compact-open-topology.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Definition 2.3.5, p. 52

> 说明见 `notes/def.compact-open-topology.md`

引用：`def.compact-open-topology`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
