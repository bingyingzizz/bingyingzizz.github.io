# 交所有 $k$-闭等价关系并验证商的泛性质
`imp.cgwh-reflective` · 推出 · strong 边 · 根 `../`

`prop.cg-kclosed-quotient` k-闭等价关系与弱 Hausdorff 商 + `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.reflective-subcategory` 反射子范畴 + `def.cgwh` 紧生成弱 Hausdorff 空间 → `thm.cgwh-reflective` 弱 Hausdorff 紧生成空间是紧生成空间的反射子范畴

全关系是 $k$-闭等价关系，所有此类关系的交 $R$ 仍是 $k$-闭等价关系。由 `prop.cg-kclosed-quotient`，$X/R$ 紧生成且弱 Hausdorff。若 $f:X\to Y$ 的靶为紧生成弱 Hausdorff 空间，则 $(f\times f)^{-1}(\Delta_Y)$ 由 `prop.weak-hausdorff-k-closed` 为 $k$-闭等价关系，故包含 $R$。于是 $f$ 唯一地通过 $X/R$ 分解，诱导映射由商拓扑连续。这就是反射的泛性质。
