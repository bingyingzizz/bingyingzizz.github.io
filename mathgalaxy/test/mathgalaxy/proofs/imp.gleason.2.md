# 由自由满射取收缩，沿拉回满射取截面
`imp.gleason` · 推出 · strong 边 · 根 `../`

`def.projective-object` 投射 / 内射对象 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.stonean-surjection-section` 到 Stonean 空间的紧满射有连续截面 → `thm.gleason` Gleason 定理

反之，设 $A$ 为 Stonean 空间，给定连续满射 $f:T\to S$ 及连续映射 $g:A\to S$。由 `prop.chaus-limits`，拉回
$$E=A\times_S T=\{(a,t):g(a)=f(t)\}$$
紧 Hausdorff。因 $f$ 满，投影 $q:E\to A$ 满。由 `prop.stonean-surjection-section` 取连续截面 $\sigma$。令 $h=\operatorname{pr}_T\sigma$，则 $fh=gq\sigma=g$。这正是 `def.projective-object` 的提升性质。
