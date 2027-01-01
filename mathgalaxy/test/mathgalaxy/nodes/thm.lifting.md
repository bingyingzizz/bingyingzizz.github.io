# 同伦提升定理　`thm.lifting`
覆叠映射的方形同伦提升定理
layer 30 · 定理 · 基本群 · 拓扑学
[在星图里打开](../#n=thm.lifting)　·　[节点索引](../index.md)

设 $p : E \to B$ 是覆叠映射，$p(e_{0}) = b_{0}$。

**同伦提升**：对任意同伦 $F : [0, 1] \times [0, 1] \to B$ 且 $F(0, 0) = b_{0}$，存在**唯一**的
提升 $\tilde{F} : [0, 1] \times [0, 1] \to E$ 使 $\tilde{F}(0, 0) = e_{0}$、$p \circ \tilde{F} = F$。
若 $F$ 是道路同伦（两端固定），则 $\tilde{F}$ 对每个 $s$ 的两个端点也都固定。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.lifting.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.lifting.4.md)

refs: A. Hatcher, Algebraic Topology, §1.3, Proposition 1.30 and its path-lifting consequences, p. 60

## 说明
道路提升的存在唯一性见 `thm.covering-path-lifting`。 初值 $e_0$ 决定从哪一片开始提升。闭道路的提升未必闭合，但两条端点固定同伦的道路若从同一点开始提升，提升后的终点一定相同。

引用：`thm.lifting`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
