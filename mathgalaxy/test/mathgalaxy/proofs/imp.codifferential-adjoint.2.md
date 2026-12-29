# 星算子平方与 Stokes
`imp.codifferential-adjoint` · 推出 · strong 边 · 根 `../`

`def.codifferential` 余微分 + `prop.hodge-star-formula` Hodge 星号的局部公式 + `def.hodge-star` Hodge 星号 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `thm.stokes` Stokes 定理 → `prop.codifferential-adjoint` 余微分的平方与形式伴随

设 $k\ge1$。对 $*\delta\alpha$ 用双星公式，得到符号指数 $nk+n+1+(n-k+1)(k-1)$，与 $k$ 同奇偶，故
$*\delta\alpha=(-1)^k\mathrm d(*\alpha).$
而 $\beta\wedge *\alpha$ 是紧支且支撑避开边界的 $(n-1)$-形式，Stokes 给其外微分积分为零。乘积法则写成
$0=\int_M\mathrm d\beta\wedge *\alpha+(-1)^{k-1}\int_M\beta\wedge\mathrm d(*\alpha).$
移项再用上式，最后按两次 Hodge 星的定义识别两个内积，即得所求。紧致无边时紧支及无边界条件自然满足。
