# 先提升底层态射，再反映运算相容性
`imp.coreflective-monoids-full` · 推出 · strong 边 · 根 `../`

`prop.functor-preserves-monoid-objects` 保有限积的函子作用于代数对象 + `def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.coreflective-monoids-full` 幺半群对象的满含入

由保有限积，乘法、单位与相应交换图经含入后仍给出幺半群对象，因而得到所述函子。两个像对象之间的幺半群同态有唯一的底层态射原像，因为含入全忠实。借助积的典范比较同构，保持乘法和单位的等式正是原范畴中对应等式的像，由忠实性可反映回去。因此原像也是幺半群同态，且唯一。对群对象再检验逆运算即可，交换律也由同样的交换图表达。∎
