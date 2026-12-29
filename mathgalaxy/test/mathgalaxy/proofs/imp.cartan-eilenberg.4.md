# 先分解边界与上同调，再用马蹄构造拼合
`imp.cartan-eilenberg` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.enough-injectives` 足够多内射对象 + `def.resolution` 消解 + `def.bicomplex` 双复形 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `lem.injective-horseshoe` 内射马蹄引理 → `lem.cartan-eilenberg` Cartan–Eilenberg 分解

**验证。** $\delta^{p+1}\delta^p=0$，因为 $I_Z^{p+1}\to I^{p+1}\to I_B^{p+2}$ 为零。增广与 $d^p$ 相容，因为 $d^p$ 正是 $K^p\to B^{p+1}\to Z^{p+1}\to K^{p+1}$ 的复合，而各步与增广交换。逐个 $q$：后两个映射单，故 $\ker\delta^p=I_Z^{p,q}$；$\delta^{p-1}$ 的像是 $I_B^{p,q}\subseteq I_Z^{p,q}$。于是水平上同调 $H^p(I^{\bullet,q})=I_Z^{p,q}/I_B^{p,q}\cong I_H^{p,q}$，即 $H^p(K^\bullet)\to H^p(I^{\bullet,\bullet})$ 是所取的内射消解。$K^p=0$（$p<p_0$）时相应各项为 $0$，故下有界。$\blacksquare$
