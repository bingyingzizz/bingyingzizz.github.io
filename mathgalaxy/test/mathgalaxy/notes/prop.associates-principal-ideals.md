# 相伴元的主理想判据　`prop.associates-principal-ideals`　·　说明
根 `../`

整除的方向与主理想的包含方向相反：$a\mid b$ 等价于 $(b)\subseteq(a)$。

不使用整环的消去律时，仍有以下一般结论：在任意含单位交换环 `def.ring` 中，$(a)=(b)$ 当且仅当存在 $c,d$ 使 $a=cb$ 且 $b=da$。因为 $a$ 落在 $(b)$ 中等价于 $a=cb$，反向同理。由此只能得到主理想相等；在原陈述中的整环前提下，额外应用 `prop.domain-cancellation` 才能从这一条件推出相伴。
