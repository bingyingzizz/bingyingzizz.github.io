# 用局部紧商表示与商映射的乘积
`imp.cg-product` · 推出 · strong 边 · 根 `../`

`prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `thm.quotient-product` 商映射与局部紧空间作积 + `def.locally-compact-space` 局部紧空间 + `thm.tykhonov` Tychonoff 定理 → `cor.cg-product` 紧生成空间与局部紧 Hausdorff 空间的积

由 `prop.cg-equivalent-conditions`，取局部紧 Hausdorff 空间 $L$ 到 $X$ 的商映射 $q:L\to X$。$L\times Y$ 为 Hausdorff，且任一点的两个紧邻域之积是紧邻域（由 `thm.tykhonov`），故局部紧。由 `thm.quotient-product`，$q\times\operatorname{id}_Y:L\times Y\to X\times Y$ 为商映射。再用紧生成性的商刻画，得 $X\times Y$ 紧生成。
