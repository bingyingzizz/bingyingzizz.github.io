# 把增加的点压成一点，再用反射延拓
`imp.compactification-extremes` · 推出 · strong 边 · 根 `../`

`def.compactification` 紧化 + `def.locally-compact-space` 局部紧空间 + `def.one-point-compactification` 一点紧化 + `prop.one-point-hausdorff` 一点紧化的分离性 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compactification-order` 紧化的支配序 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 → `prop.compactification-extremes` 最小与最大的 Hausdorff 紧化

令 $p:K\to X^\ast$ 在 $X$ 上为恒等映射，并把 $K\setminus X$ 的点都送到 $\infty$。若 $U$ 是 $X$ 中的开集，则 $p^{-1}(U)=U$ 在 $K$ 中开。若 $C$ 是 $X$ 中的紧闭集，则 $p^{-1}(X^\ast\setminus C)=K\setminus C$，同样由 `prop.hausdorff-compact-closed` 知它在 $K$ 中开。因此 $p$ 连续，且 $p\circ e$ 是 $X$ 到 $X^\ast$ 的含入映射。由 `prop.compactification-order`，$p$ 是满射，故 $K$ 支配 $X^\ast$。

> 续见 proofs/imp.compactification-extremes.3.md
