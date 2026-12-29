# 用内射嵌入的余核表示扩张，再沿代表态射拉回
`imp.ext-one-extensions` · 推出 · strong 边 · 根 `../`

`prop.ext-is-rhom` Ext 就是导出 Hom + `def.projective-object` 投射 / 内射对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.split-exact` 分裂短正合列 + `thm.five-lemma` 五引理 + `def.abelian-category` 阿贝尔范畴 → `prop.ext-one-extensions` 一次 Ext 分类扩张

反向，给定扩张 $N\xrightarrow j E\xrightarrow p M$，将 $i$ 延拓为 $v:E\to I$。因 $qvj=0$，存在唯一 $u$ 使 $up=qv$。另一延拓与 $v$ 之差经 $p$ 分解，故 $u$ 的类不变。两端恒等的同构也保持此类。映射 $(v,p):E\to E_u$ 在两端诱导恒等，由`thm.five-lemma`是同构。对 $E_u$ 取第一投影作延拓就恢复 $u$。特别地 $u=0$ 时得到 $N\oplus M$，故零类恰对应分裂扩张。
