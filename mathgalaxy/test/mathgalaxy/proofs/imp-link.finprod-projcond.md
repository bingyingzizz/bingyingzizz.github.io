# 用局部紧因子去掉乘积的紧生成化
`imp-link.finprod-projcond` · 推出 · strong 边 · 根 `../`

`cor.cond-ktop-finite-products` 底空间保有限积 + `cor.cg-product` 紧生成空间与局部紧 Hausdorff 空间的积 + `thm.top-cond-adjoint` Top 与 Cond 的伴随 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `prop.projection-formula-cond` 投影公式

由 $\underline S(\cdot)=k_\kappa S=S$ 与 `cor.cond-ktop-finite-products`，
$$(\underline S\times X)(\cdot)\cong k(S\times X(\cdot)).$$
由 `thm.top-cond-adjoint` 和 `prop.kappa-cg-basic`，底空间 $X(\cdot)$ 本身紧生成。$S$ 局部紧 Hausdorff，所以与它作积保持紧生成性（`cor.cg-product`）。故 $k(S\times X(\cdot))=S\times X(\cdot)$，同构成立。不需要将 $S$ 再分成紧块。若 $S$ 不由界内测试空间生成，则第一步只能得到 $k(k_\kappa S\times X(\cdot))$。
