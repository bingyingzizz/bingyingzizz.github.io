# 依次取出单位元、逆元和乘积
`imp.subgroup-test` · 推出 · strong 边 · 根 `../`

`def.subgroup` 子群 + `prop.group-basic` 群的基本性质 → `prop.subgroup-test` 子群判据

子群含单位元，对取逆和乘法封闭，故满足条件。反之取 $h\in H$，得 $e=hh^{-1}\in H$。于是对 $b\in H$ 有 $b^{-1}=eb^{-1}\in H$，再对 $a,b^{-1}\in H$ 使用条件，由逆元的逆等于原元素得 $ab=a(b^{-1})^{-1}\in H$。
