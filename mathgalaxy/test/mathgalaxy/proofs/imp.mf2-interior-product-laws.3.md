# 按第一列展开交错行列式
`imp.mf2-interior-product-laws` · 推出 · strong 边 · 根 `../`

`def.interior-product` 内乘 + `def.form-on-manifold` 微分形式 + `def.determinant` 行列式 + `prop.det-laplace` Laplace 展开 → `prop.interior-product-laws` 内乘的反导子律与坐标公式

**反导子律。** 内乘逐点计算，两边对 $\omega$ 与 $\eta$ 都是光滑函数线性的，所以只须在一张卡中取 $\omega=\theta_1\wedge\cdots\wedge\theta_k$、$\eta=\theta_{k+1}\wedge\cdots\wedge\theta_{k+\ell}$，各因子为坐标一形式。对 $k+\ell$ 个因子用上式。删去前 $k$ 个因子之一的各项合为 $(\iota_X\omega)\wedge\eta$。删去第 $k+b$ 个因子时符号为 $(-1)^{k+b-1}=(-1)^k(-1)^{b-1}$，各项合为 $(-1)^k\omega\wedge(\iota_X\eta)$。若 $k=0$ 或 $\ell=0$，相应的 $\iota_X\omega$ 或 $\iota_X\eta$ 按约定为零，等式变为 $\iota_X(f\eta)=f\,\iota_X\eta$ 或 $\iota_X(f\omega)=f\,\iota_X\omega$，由逐点线性成立。∎
