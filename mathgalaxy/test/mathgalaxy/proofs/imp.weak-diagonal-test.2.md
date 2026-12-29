# 利用像的 Hausdorff 性与紧集的闭投影
`imp.weak-diagonal-test` · 推出 · strong 边 · 根 `../`

`prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集

反之设对角线 $k$-闭，给定连续 $a:S\to X$（$S$ 紧 Hausdorff）。对任意紧 Hausdorff 探测 $b:T\to X$，$S\times T$ 紧 Hausdorff（Tychonoff 定理与分离性），故满足 $a(s)=b(t)$ 的点对在 $S\times T$ 中闭。由 `prop.compact-hausdorff-closed-map`，投影 $S\times T\to T$ 闭，故其像 $b^{-1}(a(S))$ 闭。这说明 $a(S)$ 是 $k$-闭的，若 $X$ 紧生成，由 `prop.cg-equivalent-conditions` 它闭，从而 $X$ 弱 Hausdorff。

> 续见 proofs/imp.weak-diagonal-test.3.md
