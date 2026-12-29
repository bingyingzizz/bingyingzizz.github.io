# 把真值条件改写成赋值集合上的递归
`imp.satisfaction-well-defined` · 推出 · strong 边 · 根 `../`

`lem.unique-readability` 唯一可读性 + `def.satisfaction` 满足关系 → `prop.satisfaction-well-defined` 满足关系的存在唯一性

以 $E$ 记从变元集到 $A$ 的全体赋值所成的集合。

**项的值。** 取 $X$ 为从 $E$ 到 $A$ 的映射全体。变元 $v$ 对应映射 $s\mapsto s(v)$，常元对应取其解释的常值映射。对 $n$ 元函数符号 $f$，令
$$G_f(h_1,\ldots,h_n)(s)=f^{\mathfrak A}(h_1(s),\ldots,h_n(s)).$$
由唯一可读性中关于项的递归定义，存在唯一映射把每个项 $t$ 送到 $X$ 的一个元素，并满足这些等式。它在 $s$ 处的值就是 $t^{\mathfrak A}[s]$，这些等式正是项的值的递归规定。

> 续见 proofs/imp.satisfaction-well-defined.2.md
