# 道路提升定理　`thm.covering-path-lifting`
覆叠映射的道路提升定理
layer 29 · 定理 · 基本群 · 拓扑学
[在星图里打开](../#n=thm.covering-path-lifting)　·　[节点索引](../index.md)

设 $p : E \to B$ 是覆叠映射，$p(e_{0}) = b_{0}$。

**道路提升**：对任意道路 $\alpha : [0, 1] \to B$ 且 $\alpha(0) = b_{0}$，存在**唯一**的道路

$$\tilde{\alpha} : [0, 1] \longrightarrow E,\qquad \tilde{\alpha}(0) = e_{0},\quad p \circ \tilde{\alpha} = \alpha.$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.borsuk-ulam`](../nodes/thm.borsuk-ulam.md) Borsuk–Ulam 定理（二维）

- …另有出边，续页见 [第 4 页](./thm.covering-path-lifting.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.covering-path-lifting.2.md)

refs: A. Hatcher, Algebraic Topology, §1.3, Proposition 1.30 and its path-lifting consequences, p. 60

## 说明
初始值决定所属片。不要求全空间或底空间连通；给定基点已排除空空间。方形同伦提升见 `thm.lifting`。

引用：`thm.covering-path-lifting`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
