# 张量保留比较映射之间的链同伦
`imp.derived-tor-welldefined` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.opposite-ring` 反环 + `thm.mod-enough-projectives` 足够多投射对象 + `thm.comparison-theorem` 比较定理 + `prop.resolution-homotopy` 消解的同伦唯一性 → `prop.tor-welldefined` 挠积的良定义性

若 $g$ 也是提升，则存在链同伦 $h$ 使 $f-g=d'h+hd$。因此
$$(f-g)\otimes v=(d'\otimes1)(h\otimes v)+(h\otimes v)(d\otimes1).$$
作用于闭链时右端是边界，故两个提升给出同一同调映射。恒等、复合及右模映射的和可分别用恒等、提升的复合及提升的和来提升。张量对两侧分别加性，且保持复合，故所得映射给出分别加性的双函子。

> 续见 proofs/imp.derived-tor-welldefined.3.md
