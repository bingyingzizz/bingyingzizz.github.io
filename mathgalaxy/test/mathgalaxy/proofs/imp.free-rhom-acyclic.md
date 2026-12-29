# 用自由凝聚态群表示截面函子
`imp.free-rhom-acyclic` · 推出 · strong 边 · 根 `../`

`prop.rhom-zs-sections` Stonean 空间上自由模的导出 Hom + `def.sheaf-cohomology` 层上同调 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 → `prop.stonean-cond-acyclic` Stonean 上凝聚阿贝尔群零调

由自由对象的泛性质，$\Gamma(S,-)=\operatorname{Hom}(\mathbb Z[S],-)$。在内射消解上逐项应用这个同构，按层上同调的定义得到 $H^n_{\mathrm{cond}}(S,M)=H^n(\operatorname{RHom}^{\mathrm{ord}}(\mathbb Z[S],M))$。按 `prop.rhom-zs-sections`，括号内的普通导出 Hom 同构于 $M(S)[0]$，故正次上同调消失。
