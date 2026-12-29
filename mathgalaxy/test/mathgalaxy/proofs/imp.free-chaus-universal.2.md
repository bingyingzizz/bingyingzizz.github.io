# 延拓的像等于稠密子集之像的闭包
`imp.free-chaus-universal` · 推出 · strong 边 · 根 `../`

`def.free-compact-hausdorff` 自由紧 Hausdorff 空间 + `def.completely-regular-space` 完全正则空间 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.free-chaus-universal` 自由紧空间的延拓与生成

由 `prop.compact-hausdorff-closed-map`，像 $\widehat u(F)$ 在 $S$ 中闭，所以包含 $\overline{u(I)}$。反向，$\widehat u^{-1}(\overline{u(I)})$ 是含稠密子集 $I$ 的闭集，只能是整个 $F$。故两者相等，$\widehat u$ 是满射当且仅当 $u(I)$ 稠密。
