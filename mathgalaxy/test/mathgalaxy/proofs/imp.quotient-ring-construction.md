# 展开代表元之积
`imp.quotient-ring-construction` · 推出 · strong 边 · 根 `../`

`def.quotient-ring` 商环 + `def.ideal` 理想 + `def.ring` 环 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.ring-hom` 环同态 + `def.normal-subgroup` 正规子群 → `prop.quotient-ring-construction` 商环的运算与自然投影

理想 $I$ 是加法子群。加法交换给出 $a+I=I+a$，所以 $I$ 是正规子群。由加法商群的构造，投影满射且零陪集的原像为 $I$。若 $x,y\in I$，则 $(a+x)(b+y)-ab=ay+xb+xy\in I$，故乘法良定义，投影保持乘法。结合律、分配律及加法交换律都由代表元上的等式传下。若 $A$ 含幺，则 $1_A+I$ 乘任意陪集不改变它，且 $1_A\in I$ 将推出所有 $a=a1_A\in I$。当 $I=A$ 时只有零陪集。

> 环 $A$ 对双边理想 $I$ 的商环运算良定义，投影 $\pi$ 是保持加法和乘法的满射，$\pi^{-1}(0)=I$。若 $A$ 含幺且 $I\ne A$，则 $1_A+I$ 是非零单位元，投影保幺。若 $I=A$，商为零环。
