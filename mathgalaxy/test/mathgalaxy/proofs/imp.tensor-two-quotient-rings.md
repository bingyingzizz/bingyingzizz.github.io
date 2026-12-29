# 对商环张量公式用第三同构定理
`imp.tensor-two-quotient-rings` · 推出 · strong 边 · 根 `../`

`cor.tensor-quotient` 商环与模的张量积 + `def.tensor-module` 张量积 + `def.quotient-module` 商模 + `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积 + `thm.first-iso-module` 模的第一同构定理 → `cor.tensor-two-quotient-rings` 两个商环的张量积

对模 $M=R/J$ 应用商环张量公式得 $R/I\otimes_RM\cong M/IM$。这里 $IM=(I+J)/J$，故商映射 $R\to M/IM$ 满射且核为 $I+J$，由模的第一同构定理有 $M/IM\cong R/(I+J)$。沿这两个同构追踪纯张量即得所述公式。

代数结构：张量积上乘法为 $(a\otimes b)(c\otimes d)=ac\otimes bd$；上述对应把它送到积 $abcd$ 的剩余类，并把 $1\otimes1$ 送到 $1$。 ∎
