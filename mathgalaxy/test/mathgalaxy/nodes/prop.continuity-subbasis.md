# 连续性的基与子基判据　`prop.continuity-subbasis`
用目标空间的基或子基检验连续性
layer 6 · 命题 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=prop.continuity-subbasis)　·　[节点索引](../index.md)

所属主题 · [连续映射](./def.continuous-map.md)

设 $f:X\to Y$ 是拓扑空间之间的映射，$\mathcal S$ 是 $Y$ 的一组基或子基。则 $f$ 连续当且仅当每个 $S\in\mathcal S$ 的原像 $f^{-1}(S)$ 在 $X$ 中开。

## 为什么成立（入边，证明在 proofs/）
- [`def.continuous-map`](../nodes/def.continuous-map.md) 连续映射 + [`def.topology-base`](../nodes/def.topology-base.md) 基与子基 + [`prop.preimage-operations`](../nodes/prop.preimage-operations.md) 原像保持并、交与补：把开集写成有限交的并，再取原像　[proofs/imp.continuity-subbasis.md](../proofs/imp.continuity-subbasis.md)

- …另有入边，续页见 [第 2 页](./prop.continuity-subbasis.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.continuity-subbasis.3.md)

refs: Munkres, Topology, §18

引用：`prop.continuity-subbasis`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
