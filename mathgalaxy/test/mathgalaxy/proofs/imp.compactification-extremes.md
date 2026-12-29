# 把增加的点压成一点，再用反射延拓
`imp.compactification-extremes` · 推出 · strong 边 · 根 `../`

`def.compactification` 紧化 + `def.locally-compact-space` 局部紧空间 + `def.one-point-compactification` 一点紧化 + `prop.one-point-hausdorff` 一点紧化的分离性 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compactification-order` 紧化的支配序 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 → `prop.compactification-extremes` 最小与最大的 Hausdorff 紧化

**一点紧化。** 由 `prop.one-point-hausdorff`，$X^\ast$ 是 Hausdorff 紧化。设 $e:X\hookrightarrow K$ 是任一 Hausdorff 紧化，用 $e$ 把 $X$ 视为 $K$ 的稠密子空间。先证 $X$ 在 $K$ 中开。给定 $x\in X$，取 $x$ 在 $X$ 中的紧邻域 $C$，再取 $K$ 中的开集 $W$ 使 $x\in W\cap X\subseteq C$。由 `prop.hausdorff-compact-closed`，$C$ 在 $K$ 中闭，故 $W\setminus C$ 是 $K$ 的开集。它与 $X$ 不交，而 $X$ 稠密，所以 $W\setminus C=\emptyset$。于是 $x\in W\subseteq C\subseteq X$。

> 续见 proofs/imp.compactification-extremes.2.md
