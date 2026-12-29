# 由余反射计算极限与余极限
`imp.cg-limits-colimits` · 推出 · strong 边 · 根 `../`

`prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 → `prop.cg-limits-colimits` 紧生成空间的极限与余极限

记 $i:k\mathbf{Top}\hookrightarrow\mathbf{Top}$。由 `prop.cg-coreflective`，$i\dashv k$ 且 $ki\cong\operatorname{id}$；后者是满含入的余反射。在 $\mathbf{Top}$ 中小极限、小余极限都存在（`prop.set-top-ab-complete`）。
对 $L=\varprojlim_{\mathbf{Top}}iD$，给任意紧生成 $T$，由伴随，连续映射 $T\to kL$ 等价于 $iT\to L$，后者等价于到各 $iD(j)$ 的相容族，亦即到 $D(j)$ 的相容族。故 $kL$ 是所求极限。特别地，二元积与沿同一靶的纤维积在 $\mathbf{Top}$ 中分别取积拓扑与拉回子空间拓扑，再作 $k$-化。
对 $M=\varinjlim_{\mathbf{Top}}iD$，每个 $iD(j)$ 紧生成。设 $U\subseteq M$ 为 $k$-开，则沿各结构映射的原像

> 续见 proofs/imp.cg-limits-colimits.2.md
