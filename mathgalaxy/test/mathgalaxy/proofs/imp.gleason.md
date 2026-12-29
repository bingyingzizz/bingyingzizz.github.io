# 由自由满射取收缩，沿拉回满射取截面
`imp.gleason` · 推出 · strong 边 · 根 `../`

`def.projective-object` 投射 / 内射对象 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.stonean-surjection-section` 到 Stonean 空间的紧满射有连续截面 → `thm.gleason` Gleason 定理

由 `prop.chaus-quotient-equiv`，在 $\mathbf{CHaus}$ 中满态射就是连续满射。

设 $S$ 投射。由 `prop.chaus-quotient-of-free`，有连续满射 $p:\beta(S^{\mathrm{disc}})\to S$。将 $1_S$ 沿 $p$ 提升得到 $i$，使 $pi=1_S$。由 `prop.stonean-free-retract`，$S$ 为 Stonean 空间。

> 续见 proofs/imp.gleason.2.md
