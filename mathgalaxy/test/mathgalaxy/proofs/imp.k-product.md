# 由紧块上的连续性比较 k-拓扑
`imp.k-product` · 推出 · strong 边 · 根 `../`

`def.k-topology` k-开、k-闭与 k-拓扑 + `cor.cg-product` 紧生成空间与局部紧 Hausdorff 空间的积 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.product-continuity` 积拓扑的坐标判据 → `prop.k-product` k-化与积

**第一式。** 按 `def.k-topology`，$k$-拓扑由「哪些紧 Hausdorff 块映射连续」决定，而关键是一条逐点事实：
- **对 $T$ 紧 Hausdorff，$g : T \to X$ 连续 $\iff$ $g : T \to kX$ 连续。** 反向显然（$kX$ 拓扑更细）；正向因为 $kX$ 的开集就是这么定义的：$U \subseteq kX$ 开 $\iff$ 沿每个紧 Hausdorff 映射的拉回开，取 $g$ 即得 $g^{-1}(U)$ 开。
- 由 `prop.product-continuity`，对 $T$ 紧 Hausdorff：$(g_{1}, g_{2}) : T \to X \times Y$ 连续 $\iff$ $g_{1} : T\to X$ 与 $g_{2} : T \to Y$ 都连续 $\iff$ $g_{1} : T \to kX$ 与 $g_{2}$ 都连续 $\iff$ $T \to kX\times Y$ 连续。
- 两张 $k$-拓扑 $k(X\times Y)$ 与 $k(kX\times Y)$ 由**同一族**测试映射（

> 续见 proofs/imp.k-product.2.md
