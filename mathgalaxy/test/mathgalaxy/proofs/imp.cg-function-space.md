# 在紧块上检验闭性
`imp.cg-function-space` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.cg-function-space` 函数空间弱 Hausdorff

**证明。** 取以紧 Hausdorff 空间为定义域的连续映射 $g : T \to kC(X, Y)$，要证 $g(T)$ 在 $kC(X,Y)$ 中闭。$kC(X,Y)$ 由 `prop.cg-coreflective` 是 $k$-空间，依 `prop.cg-equivalent-conditions` 只需证：对**每个**紧 Hausdorff 的 $T'$ 与连续 $h : T'\to kC(X,Y)$，
$$A := \{\, t'\in T' : h(t')\in g(T) \,\}$$
在 $T'$ 中闭。
- 对每个 $x\in X$，求值映射 $\mathrm{ev}_{x} : kC(X,Y)\to Y$ 连续（紧开拓扑中 $\mathrm{ev}_{x}^{-1}(V)=\{f : f(\{x\})\subseteq V\}$ 是子基开集，$k$-化只加细拓扑）。
- 两个映射 $X\to Y$ 相等当且仅当

> 续见 proofs/imp.cg-function-space.2.md
