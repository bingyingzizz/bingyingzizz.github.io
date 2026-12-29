# 自由消解对偶与紧提升
`imp.rhom-discrete-circle` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `thm.pid-injective-divisible` 内射等价于可除 + `thm.tykhonov` Tychonoff 定理 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.continuous-hom-condensed` 连续同态与内部 Hom + `prop.exact-to-triangle` 正合列给出导出三角 → `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom

取 $A$ 为 $D$ 的底集，令 $\mathbb Z^{(A)}\to D$ 把每个基元送到相应的元素。由 `thm.pid-free-submodule`，它的核自由，并有一组以某个子集 $B\subseteq A$ 为指标的基，故 $|B|\le |A|$。这给出自由消解 $0\to\mathbb Z^{(B)}\xrightarrow{f}\mathbb Z^{(A)}\to D\to0$。离散商中的紧子集有限，逐点取原像即可验证 `prop.exact-sequence-topo-ab` 的紧提升条件，因此消解在凝聚态化后仍正合。

> 续见 proofs/imp.rhom-discrete-circle.2.md
