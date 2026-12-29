# 幺半群范畴　`def.category-of-monoids`　·　说明
根 `../`

自由幺半群中的元素是有限字，见 `prop.free-objects-examples`。积、等化子和拉回的底集构造见 `prop.forgetful-preserves-limits`。余积是自由积，推出还要识别共同来源的元素，见 `prop.algebra-categories-colimits`。

平凡幺半群既始又终，因为从它出发的同态必须把唯一元素送到单位元，映入它的同态也唯一。

把群看作每个元素都有逆的幺半群，群范畴 $\mathbf{Grp}$ 就是幺半群范畴的满子范畴。事实上，两个群之间的幺半群同态 $f$ 满足 $f(a)f(a^{-1})=f(a^{-1})f(a)=1$，故 $f(a^{-1})=f(a)^{-1}$。

这个满子范畴还是反射子范畴。反射把幺半群送到它的群化，也就是从它出发到群的同态中最一般的一个，构造与泛性质见 `prop.monoid-group-completion`。

两个同态的逐点积可能不保乘法。例如取非交换群上的两个恒等映射。若平方映射保乘法，则 $(ab)^2=a^2b^2$，两端左消去 $a$、右消去 $b$ 就得 $ba=ab$，矛盾。
