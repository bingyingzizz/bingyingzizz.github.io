# 反转结构箭头并在生成元上验算
`imp.bialgebra-examples` · 推出 · strong 边 · 根 `../`

`def.monoid-object` 幺半群对象 + `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积 → `prop.bialgebra-examples` 双代数的例子

交换 $k$-代数的余积是在 $k$ 上的推出，即张量积，始对象是 $k$。反转幺半群对象的结构箭头，得到代数同态 $\Delta:A\to A\otimes_k A$ 和 $\varepsilon:A\to k$。结合律与单位律反转后恰是余结合律和两侧余单位律。

第一组由多项式求值给出。第二组中 $t\otimes t$ 有逆 $t^{-1}\otimes t^{-1}$，且 $1$ 可逆，所以两张同态都能延拓到 Laurent 多项式环。两次余乘在 $t$ 上的两种复合，第一组均给出 $t\otimes1\otimes1+1\otimes t\otimes1+1\otimes1\otimes t$，第二组均给出 $t\otimes t\otimes t$。在任一因子上作用余单位都得到 $t$，故各律在生成元上成立，从而处处成立。∎
