# 用一个共同上界控制有限个坐标
`imp.profinite-kernel-basis` · 推出 · strong 边 · 根 `../`

`def.profinite-group` 投射有限群 + `def.product-topology` 积拓扑 + `prop.discrete-hom-open-kernel` 到离散群的连续同态判据 → `lem.profinite-kernel-basis` 投射核构成单位元邻域基

投影 $p_i$ 为连续群同态，故核 $\ker p_i$ 是正规子群。因 $C_i$ 离散，由 `prop.discrete-hom-open-kernel`，这个核开。

设 $V$ 是单位元的邻域。由积拓扑的定义，存在有限指标集 $T$ 使所有满足 $p_i(x)=e$（$i\in T$）的 $x\in G$ 都在 $V$ 中。取 $j$ 为 $T$ 的一个上界。若 $p_j(x)=e$，则对每个 $i\in T$ 有 $p_i(x)=f_{ij}(p_j(x))=e$，故 $\ker p_j\subseteq V$。∎
