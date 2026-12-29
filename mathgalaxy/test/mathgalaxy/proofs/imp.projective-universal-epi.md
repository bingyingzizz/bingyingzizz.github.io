# 把提升问题拉回到投射对象上
`imp.projective-universal-epi` · 推出 · strong 边 · 根 `../`

`def.projective-object` 投射 / 内射对象 + `def.section-retraction` 截面与收缩 + `def.mono` 单态射与满态射 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.projective-universal-epi` 投射对象与满态射的截面

若 $X$ 投射，沿任意满态射 $Y\to X$ 提升 $1_X$ 就得到截面。反之，给定满态射 $p:Y\to Z$ 与 $f:X\to Z$，令 $a:X\times_ZY\to X$、$b:X\times_ZY\to Y$ 为投影。由假设 $a$ 满，故有截面 $s$。于是 $pbs=fas=f$，即 $bs$ 提升了 $f$。
