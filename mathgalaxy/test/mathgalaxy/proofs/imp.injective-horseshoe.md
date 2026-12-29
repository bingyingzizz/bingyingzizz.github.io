# 将左端增广延拓至中项，对余核列迭代
`imp.injective-horseshoe` · 推出 · strong 边 · 根 `../`

`def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `thm.snake-lemma` 蛇引理 + `def.split-exact` 分裂短正合列 → `lem.injective-horseshoe` 内射马蹄引理

令 $i:U\to V$、$p:V\to W$ 为原列箭头，$a:U\to I^0$、$b:W\to J^0$ 为增广。利用 $I^0$ 的内射性取 $t:V\to I^0$ 使 $ti=a$。于是 $(t,bp):V\to I^0\oplus J^0$ 与 $a,b$ 一起给出从原列到标准分裂列的态射。两端单，由`thm.snake-lemma`知中间也单，且三个余核组成短正合列。有限直和在此也是积，对各分量分别延拓即可证明中项内射。

正合性使两端余核分别嵌入 $I^1,J^1$。对余核列重复上一步。各次微分取本次的余核投影再接下次的嵌入，故其核是前次箭头的像，复合为零。两端恢复原微分，各次含入、投影由余核的函子性与微分交换。逐次分裂足矣，无须分裂映射本身构成上链映射。
