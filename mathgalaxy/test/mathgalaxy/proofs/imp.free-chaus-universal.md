# 延拓的像等于稠密子集之像的闭包
`imp.free-chaus-universal` · 推出 · strong 边 · 根 `../`

`def.free-compact-hausdorff` 自由紧 Hausdorff 空间 + `def.completely-regular-space` 完全正则空间 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.free-chaus-universal` 自由紧空间的延拓与生成

离散空间的子集都闭，且任意函数都连续，所以特征函数把每个点与不含它的闭集分开。故 $I$ 完全正则，由 `prop.chaus-reflective`，典范映射 $I\to\beta I$ 是像稠密的嵌入，可把 $I$ 视为 $F$ 的稠密子空间。任意点族在离散空间上连续，再由同一命题的泛性质唯一延拓。

> 续见 proofs/imp.free-chaus-universal.2.md
