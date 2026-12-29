# 用自由对象的张量公式把参数并入截面
`imp.section-formula-condset` · 推出 · strong 边 · 根 `../`

`lem.ext-stonean-section` Stonean 上 Ext 的截面公式 + `prop.free-sheaf-tensor` 自由对象的张量积 + `def.sheaf-cohomology` 层上同调 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 → `cor.ext-cond-set-section` Ext 的截面公式

把 Stonean 截面公式用于 $\mathbb Z[X]$，得到
$$\underline{\operatorname{Ext}}^n_{\mathbb Z}(\mathbb Z[X],N)(S)\cong\operatorname{Ext}^n_{\mathbb Z}(\mathbb Z[X]\otimes\mathbb Z[S],N).$$
由自由阿贝尔层的张量公式，第一变量同构于 $\mathbb Z[X\times S]$。取内射消解 $N\to I^\bullet$。按自由阿贝尔层伴随的泛性质，$\operatorname{Hom}(\mathbb Z[X\times S],I^\bullet)$ 就是截面复形 $\Gamma(X\times S,I^\bullet)$。取第 $n$ 次上同调得到 $H^n(X\times S,N)$。各同构均为自然同构。
