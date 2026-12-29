# Grothendieck 拓扑　`def.grothendieck-topology`　·　续页（第 2 页）
[在星图里打开](../#n=def.grothendieck-topology)　·　第 1 页 [nodes/def.grothendieck-topology.md](./def.grothendieck-topology.md)

## 陈述（续）
范畴 $\mathcal{C}$ 上的 **Grothendieck 拓扑**是对每个 $X$ 指定一族**覆盖筛** $J(X)$，满足：

1. $h_{X} \in J(X)$；
2. **拉回稳定**：$R \in J(X)$、$f : Y \to X$ $\implies$ $f^{*}(R) := R \times_{h_{X}} h_{Y} \in J(Y)$；
3. **传递**：$R, R' \subseteq h_{X}$，若 $R' \in J(X)$ 且对每个 $f \in R'(Y)$ 有 $f^{*}(R) \in J(Y)$，则 $R \in J(X)$。

带 Grothendieck 拓扑的范畴叫 **景**。

> 续见 [nodes/def.grothendieck-topology.3.md](./def.grothendieck-topology.3.md)
