# 最小子域与归纳构造相互包含
`imp.generated-field-iterated` · 推出 · strong 边 · 根 `../`

`def.generated-field` 生成的中间域 → `prop.generated-field-iterated` 多个元素生成域的逐步构造

参与取交的子域至少有 $E$。交集含 $F$ 和 $S$，因而含 $0,1$。任意两个交中元素的差与积仍在每个子域内，非零元素的逆也如此。故交是子域，而且按构造包含于每个候选。

$F(S\cup T)$ 包含 $F(S)$ 和 $T$，于是包含 $F(S)(T)$。反过来，$F(S)(T)$ 包含 $F,S,T$，因而包含 $F(S\cup T)$。反复取 $T$ 为单点集就得到有限情形。

> $F(S)$ 是包含 $F$ 和 $S$ 的最小子域。一次添入 $S\cup T$ 与先添 $S$ 再添 $T$ 得到同一个子域，即 $F(S\cup T)=F(S)(T)$。
