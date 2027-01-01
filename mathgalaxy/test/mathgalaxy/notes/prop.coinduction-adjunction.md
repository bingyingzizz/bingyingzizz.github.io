# 标量限制与余诱导的伴随　`prop.coinduction-adjunction`　·　说明
根 `../`

取 $R=\mathbb Z$，可由内射阿贝尔群造出任意环 $S$ 上的内射左模。`thm.mod-enough-injectives` 正是这样得到的。

**保持内射模是通用结论的特例。** 由 `prop.scalar-restriction-exact`，标量限制 $f_{\ast}$ 正合，所以它作为左伴随保持单态射；其右伴随余诱导保持内射模，恰是 `prop.right-adjoint-injective` 的适用情形。余诱导与标量限制之间的伴随本身仍由本条的 Hom 同构给出。
