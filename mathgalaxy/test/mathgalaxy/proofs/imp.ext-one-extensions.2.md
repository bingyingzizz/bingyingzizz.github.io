# 用内射嵌入的余核表示扩张，再沿代表态射拉回
`imp.ext-one-extensions` · 推出 · strong 边 · 根 `../`

`prop.ext-is-rhom` Ext 就是导出 Hom + `def.projective-object` 投射 / 内射对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.split-exact` 分裂短正合列 + `thm.five-lemma` 五引理 + `def.abelian-category` 阿贝尔范畴 → `prop.ext-one-extensions` 一次 Ext 分类扩张

给定 $u:M\to C$，令 $E_u=I\times_C M$。这是 $(q,-u):I\oplus M\to C$ 的核。投影 $p:E_u\to M$ 的核为 $(i,0)$，且 $p$ 满。事实上，若 $ap=0$，则 $(0,a)$ 消去上述核，因 $(q,-u)$ 满，按 `def.abelian-category` 它是自身核的余核，故 $(0,a)$ 经它分解为 $b(q,-u)$。由 $bq=0$ 得 $b=0$，故 $a=0$。改取 $u+qt$ 时，分块变换 $(x,m)\mapsto(x+tm,m)$ 给出两端不变的同构。

> 续见 proofs/imp.ext-one-extensions.3.md
