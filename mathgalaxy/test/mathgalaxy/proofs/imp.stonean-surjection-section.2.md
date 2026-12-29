# 取极小闭子集，比较整条纤维落入的开集
`imp.stonean-surjection-section` · 推出 · strong 边 · 根 `../`

`lem.minimal-closed-surjection` 满射的极小闭子集 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.stonean-basic` 极不连通的基本性质 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.stonean-surjection-section` 到 Stonean 空间的紧满射有连续截面

若 $x\in U$，则 $p(x)\in\overline{V(U)}$。事实上，对 $p(x)$ 的任意开邻域 $N$，集合 $W=U\cap p^{-1}(N)$ 是含 $x$ 的开集，故 $V(W)\ne\emptyset$。$V(W)$ 中的点的纤维非空，且整条含于 $U\cap p^{-1}(N)$，所以 $V(W)\subseteq N\cap V(U)$。

> 续见 proofs/imp.stonean-surjection-section.3.md
