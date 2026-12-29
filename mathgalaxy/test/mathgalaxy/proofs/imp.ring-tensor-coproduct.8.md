# 验证推出的泛性质
`imp.ring-tensor-coproduct` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.tensor-module` 张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.ring-hom` 环同态 + `def.balanced-map` 平衡双加性映射 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积

若 $D=0$ 而目标环非零，上述加法映射必须把零送到 $1_E\ne0$，矛盾。故此时不存在以非零环为顶点的余锥。例中用到的两个素数互素，张量积同时被二和三杀死，故为零。

> 在允许零环的有单位交换环与保单位同态范畴中，$A\to B$ 与 $A\to C$ 的推出是 $B\otimes_A C$，两支为 $b\mapsto b\otimes1$、$c\mapsto1\otimes c$。任一相容的 $f:B\to E$、$g:C\to E$ 唯一诱导保单位同态 $b\otimes c\mapsto f(b)g(c)$。若只允许非零环，须张量积非零，否则连非零顶点的余锥也不存在。
