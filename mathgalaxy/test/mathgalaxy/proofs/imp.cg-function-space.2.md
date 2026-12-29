# 在紧块上检验闭性
`imp.cg-function-space` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.cg-function-space` 函数空间弱 Hausdorff

逐点相等。于是
$$A = \operatorname{pr}_{T'}(B), \qquad B := \bigcap_{x\in X} B_{x}, \qquad B_{x} := \{\,(t',t)\in T'\times T : \mathrm{ev}_{x}h(t') = \mathrm{ev}_{x}g(t)\,\};$$
- $B_{x}$ 是连续映射 $(\mathrm{ev}_{x}h)\times(\mathrm{ev}_{x}g) : T'\times T\to Y\times Y$ 下对角线 $\Delta_{Y}$ 的原像。$Y$ 弱 Hausdorff，故 $\Delta_{Y}$ 是 $k$-闭的（`prop.weak-hausdorff-k-closed`）；$T'\times T$ 由 Tychonoff 定理紧且 Hausdorff，所以 $B_{x}$ 闭；
- 闭集之交 $B$ 闭；

> 续见 proofs/imp.cg-function-space.3.md
