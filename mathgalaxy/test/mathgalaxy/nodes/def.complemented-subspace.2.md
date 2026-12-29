# 可补子空间　`def.complemented-subspace`　·　续页（第 2 页）
[在星图里打开](../#n=def.complemented-subspace)　·　第 1 页 [nodes/def.complemented-subspace.md](./def.complemented-subspace.md)

## 陈述（续）
设 $E$ 是赋范空间，$X, Y \subseteq E$ 是线性子空间。

1. 称 $X, Y$ **代数互补**（记 $\mathrm{AC}$），若 $X + Y = E$ 且 $X \cap Y = \{0\}$。由 `prop.direct-sum-criterion`，每个 $e \in E$ 唯一写成 $e = x + y$，定义**投影** $P_X e := x$、$P_Y e := y$。
2. 称 $X, Y$ **拓扑互补**（记 $\mathrm{TC}$），若这两个子空间代数互补，且 $P_X$（等价地 $P_Y = I - P_X$）是**有界**线性算子。
3. 称子空间 $X \subseteq E$ **可补**，若存在子空间 $Y \subseteq E$ 使 $X, Y$ 拓扑互补。

> 续见 [nodes/def.complemented-subspace.3.md](./def.complemented-subspace.3.md)
