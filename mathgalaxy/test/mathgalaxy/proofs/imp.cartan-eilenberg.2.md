# 先分解边界与上同调，再用马蹄构造拼合
`imp.cartan-eilenberg` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.enough-injectives` 足够多内射对象 + `def.resolution` 消解 + `def.bicomplex` 双复形 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `lem.injective-horseshoe` 内射马蹄引理 → `lem.cartan-eilenberg` Cartan–Eilenberg 分解

**构造。** 由足够多内射，取 $B^p$、$H^p$ 的内射消解 $I_B^{p,\bullet}$、$I_H^{p,\bullet}$（零对象取零消解）。对第一列用 `lem.injective-horseshoe`，得 $Z^p$ 的内射消解 $I_Z^{p,\bullet}$ 及逐次分裂的短正合列 $0\to I_B^{p,\bullet}\to I_Z^{p,\bullet}\to I_H^{p,\bullet}\to0$，它与各增广相容。再对第二列用同一引理，其中 $B^{p+1}$ 取已选的 $I_B^{p+1,\bullet}$，得 $K^p$ 的内射消解 $I^{p,\bullet}$ 及逐次分裂的短正合列 $0\to I_Z^{p,\bullet}\to I^{p,\bullet}\to I_B^{p+1,\bullet}\to0$。水平微分定义为复合


> 续见 proofs/imp.cartan-eilenberg.3.md
