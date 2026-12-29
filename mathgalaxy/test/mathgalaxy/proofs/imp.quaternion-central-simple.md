# 用两次共轭分离四个坐标
`imp.quaternion-central-simple` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 + `def.central-simple-algebra` 中心单代数 + `def.ring-center` 环的中心 → `prop.quaternion-central-simple` 四元数代数是中心单代数

因为 $i^2=a$、$j^2=b$ 都是非零标量，$i,j$ 可逆。定义两个共轭算子 $S(q)=iqi^{-1}$、$T(q)=jqj^{-1}$。在基 $1,i,j,ij$ 上，$S$ 的符号依次为 $+,+,-,-$，$T$ 的符号依次为 $+,-,+,-$。两个算子共同固定的元素恰为标量，也恰是与两个生成元都交换的元素。因 $i,j$ 生成整个代数而标量居中，由环中心的定义，这正是 $Z(D)=F$。

> 续见 proofs/imp.quaternion-central-simple.2.md
