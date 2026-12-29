# 先分解边界与上同调，再用马蹄构造拼合
`imp.cartan-eilenberg` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.enough-injectives` 足够多内射对象 + `def.resolution` 消解 + `def.bicomplex` 双复形 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `lem.injective-horseshoe` 内射马蹄引理 → `lem.cartan-eilenberg` Cartan–Eilenberg 分解

记 $Z^{p} := \ker d^{p}$、$B^{p} := \operatorname{im} d^{p-1}$、$H^p=Z^p/B^p$。由 `prop.cycle-boundary-sequences` 有短正合列
$$0\to B^p\to Z^p\to H^p\to0,\qquad0\to Z^p\to K^p\to B^{p+1}\to0.$$

> 续见 proofs/imp.cartan-eilenberg.2.md
