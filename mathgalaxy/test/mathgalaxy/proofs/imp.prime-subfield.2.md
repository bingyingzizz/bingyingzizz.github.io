# 由单位元的整数倍确定最小子域
`imp.prime-subfield` · 推出 · strong 边 · 根 `../`

`def.characteristic` 域的特征 + `thm.int-division` 整数的带余除法 + `prop.zmodn-field` 剩余类环的域判据 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.field-domain` 域是整环 + `def.ring-hom` 环同态 → `prop.prime-subfield` 域的特征与素域分类

按 `def.characteristic`，若特征为零，核不含正整数，取相反数可知也不含负整数。由分式域的泛性质，$\iota$ 延拓为 $\mathbb Q\hookrightarrow K$。其像中的每个元素都是两个整数的像之商，因而在任何子域中。

> 续见 proofs/imp.prime-subfield.3.md
