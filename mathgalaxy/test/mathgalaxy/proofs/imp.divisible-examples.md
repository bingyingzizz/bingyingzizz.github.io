# 有理数直接除法与两个标准商群的性质
`imp.divisible-examples` · 推出 · strong 边 · 根 `../`

`def.divisible-group` 可除群 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.qz-divisible-injective` 有理数模整数群可除且内射 + `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性 → `ex.divisible-groups` 可除群的例子

对有理数 $a/b$ 与非零整数 $n$，取 $a/(bn)$ 即得 $n(a/(bn))=a/b$，所以 $\mathbb Q$ 可除。由 `thm.pid-injective-divisible`，它是内射整数模。`prop.qz-divisible-injective` 已给出有理数模整数群的可除性与内射性，`prop.prufer-realizations-divisible` 已给出 Prüfer 群的两种模型、可除性及内射性。三者均满足题述性质。

> 这里逐个解乘法方程得到可除性，再由 `thm.pid-injective-divisible` 得到内射性。
