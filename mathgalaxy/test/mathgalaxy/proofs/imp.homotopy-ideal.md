# 同伦公式与加法、复合及逐项函子相容
`imp.homotopy-ideal` · 推出 · strong 边 · 根 `../`

`def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `prop.complex-additive` 复形范畴是加法范畴 + `def.additive-functor` 加法函子 → `prop.homotopy-ideal` 零伦态射理想

若 $f=ds+sd$、$g=dt+td$，则 $f-g=d(s-t)+(s-t)d$，而零映射取零同伦即可。给定可复合的上链映射 $a,b$，因它们与微分交换，$afb=d(asb)+(asb)d$。因此 `def.homotopy-category` 中的 $u\sim v$ 即二者之差属于这个加法子群，等价类就是陪集，逐类相加良定义。再由 $u'v'-uv=(u'-u)v'+u(v'-v)$ 知商上的复合良定义。复合的结合律、恒等律与双线性从代表元传递到商，商函子保持加法。

由`prop.complex-additive`，原范畴有零对象和二元双积。刻画它们的恒等式只用零、加法、复合与恒等态射，故在商中仍成立。加法函子也保持这些运算，逐项作用保持微分平方零及同伦等式，故诱导商上的加法函子。
