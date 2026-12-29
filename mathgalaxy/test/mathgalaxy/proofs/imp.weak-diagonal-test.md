# 利用像的 Hausdorff 性与紧集的闭投影
`imp.weak-diagonal-test` · 推出 · strong 边 · 根 `../`

`prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集

若 $X$ 弱 Hausdorff，取紧 Hausdorff 空间 $S$ 及连续映射 $(a,b):S\to X\times X$。由 `prop.coproduct-chaus`，$S\amalg S$ 紧 Hausdorff，其连续像 $K=a(S)\cup b(S)$ 由 `prop.weak-hausdorff-basic` 为紧 Hausdorff 子空间。在 $K\times K$ 中对角线闭，所以 $a,b$ 的等值集在 $S$ 中闭。由 $k$-闭的定义得 $\Delta_X$ 是 $k$-闭的。

> 续见 proofs/imp.weak-diagonal-test.2.md
