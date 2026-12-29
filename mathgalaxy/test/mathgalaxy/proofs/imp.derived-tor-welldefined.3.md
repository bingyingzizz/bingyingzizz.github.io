# 张量保留比较映射之间的链同伦
`imp.derived-tor-welldefined` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.opposite-ring` 反环 + `thm.mod-enough-projectives` 足够多投射对象 + `thm.comparison-theorem` 比较定理 + `prop.resolution-homotopy` 消解的同伦唯一性 → `prop.tor-welldefined` 挠积的良定义性

对同一 $M$ 的两个消解，由 `prop.resolution-homotopy`，提升恒等的双向比较映射互为同伦逆。取 $v=1_N$，上式说明它们在张量后仍互为同伦逆。三条消解间比较映射的复合仍提升恒等，故同构相容。对一般 $u$，先换消解再提升与先提升再换消解同样都提升 $u$，所以比较同构对两个变量自然。
