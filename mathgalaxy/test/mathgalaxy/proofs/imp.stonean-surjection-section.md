# 取极小闭子集，比较整条纤维落入的开集
`imp.stonean-surjection-section` · 推出 · strong 边 · 根 `../`

`lem.minimal-closed-surjection` 满射的极小闭子集 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.stonean-basic` 极不连通的基本性质 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.stonean-surjection-section` 到 Stonean 空间的紧满射有连续截面

由 `lem.minimal-closed-surjection` 取仍映满 $A$ 的极小闭子集 $F$，记 $p=q|_F$。由 `prop.compact-basic-operations`，$F$ 紧，故由 `prop.compact-hausdorff-closed-map`，$p$ 是闭映射。对 $F$ 的非空开集 $U$，置
$$V(U)=A\setminus p(F\setminus U).$$
它恰由整条纤维都在 $U$ 内的点组成。$F\setminus U$ 是 $F$ 的真闭子集，所以 $p(F\setminus U)$ 闭，由极小性又不等于 $A$。因此 $V(U)$ 是非空开集。

> 续见 proofs/imp.stonean-surjection-section.2.md
