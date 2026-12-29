# 只用乘法验证函子的分解
`imp.ring-localization-monoid` · 推出 · strong 边 · 根 `../`

`prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.localization` 范畴的局部化 + `def.functor` 函子 → `prop.ring-localization` 交换环局部化的单对象范畴解释

分解函子在对象上只能取 $X$，在态射上只能取 $a/s\mapsto f_a f_s^{-1}$。若 $a/s=b/t$，则有 $u\in S$ 使 $uta=usb$。应用函子并消去可逆的 $f_u$，得 $f_t f_a=f_s f_b$，从而两个分式的像相等。此公式保持单位，且由可交换性有
$$(f_a f_s^{-1})(f_b f_t^{-1})=f_{ab}f_{st}^{-1}.$$
因此确实得到唯一分解。若还考虑自然变换，其分量与每个 $s$ 的像满足自然性，也就与这些像的逆满足自然性，故同样适用于每个分式。

> 设 $S$ 是交换含幺环 $R$ 的乘性子集。函子 $B(R,\cdot)\to B(S^{-1}R,\cdot)$ 把 $a$ 送到 $a/1$，是使 $S$ 中态射可逆的范畴局部化。把 $S$ 送到同构的函子 $F$ 唯一地经它分解，分解函子把 $a/s$ 送到 $F(a)F(s)^{-1}$。
