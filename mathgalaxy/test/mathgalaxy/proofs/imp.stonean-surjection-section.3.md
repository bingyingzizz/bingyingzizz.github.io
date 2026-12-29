# 取极小闭子集，比较整条纤维落入的开集
`imp.stonean-surjection-section` · 推出 · strong 边 · 根 `../`

`lem.minimal-closed-surjection` 满射的极小闭子集 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.stonean-basic` 极不连通的基本性质 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.stonean-surjection-section` 到 Stonean 空间的紧满射有连续截面

若两个不同点 $x,x'\in F$ 有同一像，取分离它们的不交开集 $U\ni x$、$U'\ni x'$。每条纤维非空，不能同时含于 $U$ 和 $U'$，故开集 $V(U),V(U')$ 不交，它们的闭包却都含公共像 $p(x)$，与 `prop.stonean-basic` 矛盾。因此 $p$ 单射。由 `prop.homeomorphism-criteria`，$p$ 是同胚，其逆与 $F\hookrightarrow E$ 复合即为截面。
