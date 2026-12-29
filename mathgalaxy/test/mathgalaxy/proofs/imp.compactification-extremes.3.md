# 把增加的点压成一点，再用反射延拓
`imp.compactification-extremes` · 推出 · strong 边 · 根 `../`

`def.compactification` 紧化 + `def.locally-compact-space` 局部紧空间 + `def.one-point-compactification` 一点紧化 + `prop.one-point-hausdorff` 一点紧化的分离性 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compactification-order` 紧化的支配序 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 → `prop.compactification-extremes` 最小与最大的 Hausdorff 紧化

**Stone–Čech 紧化。** 设 $X$ 完全正则。由 `prop.chaus-reflective`，$e_X:X\to\beta X$ 是像稠密的嵌入，故它是 Hausdorff 紧化。给定任一 Hausdorff 紧化 $e:X\hookrightarrow K$，反射的泛性质给出连续映射 $p:\beta X\to K$ 使 $p\circ e_X=e$。由 `prop.compactification-order`，$p$ 是满射，故 $\beta X$ 支配 $K$。

**唯一性。** 两个最小者互相支配，两个最大者也互相支配。由 `prop.compactification-order`，它们等价。
