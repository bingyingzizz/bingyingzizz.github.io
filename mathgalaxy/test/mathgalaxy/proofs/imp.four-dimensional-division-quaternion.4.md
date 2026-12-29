# 借二次子域从反交换生成元构造一组基
`imp.four-dimensional-division-quaternion` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 + `def.division-algebra` 除法代数 + `cor.linear-full-rank` 秩与单满射判据 + `thm.dimension` 维数良定义 + `prop.basis-unique-expansion` 基的唯一表示判据 + `def.field-extension` 域扩张 + `prop.quaternion-model` 四元数代数的构造与唯一性 + `def.ring-center` 环的中心 → `thm.four-dimensional-division-quaternion` 四维中心除代数是四元数代数

线性映射 $y\mapsto iyi^{-1}$ 的平方是恒等，因为 $i^2=a$ 居中；它不是恒等，因为 $i\notin F$。记此映射为 $S$，取 $S(y)\ne y$，令 $j=y-S(y)\ne0$，则 $S(j)=-j$，即 $ij=-ji$。$S$ 逐点固定 $K=F(i)=F(x)$，在 $Kj$ 上则等于负恒等。因特征不为二，$K\cap Kj=0$。右乘 $j$ 可逆，故 $Kj$ 与 $K$ 都是二维 $F$-空间，分别以 $j,ij$ 和 $1,i$ 为基。因此 $D=K\oplus Kj$。

> 续见 proofs/imp.four-dimensional-division-quaternion.5.md
