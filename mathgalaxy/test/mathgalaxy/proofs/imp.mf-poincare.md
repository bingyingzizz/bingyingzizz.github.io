# 链同伦 $\mathrm{d}K + K\mathrm{d} = \operatorname{id}$ $\implies$ 闭形式恰当
`imp.mf-poincare` · 推出 · strong 边 · 根 `../`

`prop.de-rham-homotopy` 光滑同伦公式 + `def.star-shaped` 星形集 + `def.de-rham-complex` de Rham 上同调 → `lem.poincare-lemma` Poincaré 引理

平移坐标使星点为原点。取 $H(x,t)=tx$，星形条件保证其像在 $U$，且此同伦光滑到端点。由 `prop.de-rham-homotopy` 的上链同伦公式，
$$\mathrm dK+K\mathrm d=H_1^*-H_0^*.$$
$H_1=\operatorname{id}_U$，$H_0$ 为常映射。正次数 $k\ge1$ 时常映射的微分为零，故 $H_0^*\omega=0$，闭形式满足 $\omega=\mathrm d(K\omega)$。零次时 $H_0^*f=f(0)$，因此 $\mathrm df=0$ 给出 $f=f(0)$，而 $B^0=0$，故 $H^0=\mathbb R$。把直线同伦换成任何光滑收缩同伦即得所述推广。
