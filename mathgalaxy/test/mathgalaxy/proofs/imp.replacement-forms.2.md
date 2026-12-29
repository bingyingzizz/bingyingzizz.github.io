# 在任意结构中逐条比较公理的含义
`imp.replacement-forms` · 推出 · strong 边 · 根 `../`

`def.satisfaction` 满足关系 + `def.formula` 公式 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `prop.replacement-forms` 替换公理模式的几种形式

**翻译各条公理。** 对 $a\in M$，记 $a_E=\{d\in M:(d,a)\in E\}$。固定参数 $p$ 的值，以 $\varphi(d,b)$ 表示 $x,y$ 分别取 $d,b$ 时 $\varphi$ 为真，并记
$$\varphi[a]=\{b\in M:\exists d\in a_E,\ \varphi(d,b)\}.$$
变元 $A,B$ 不出现在 $\varphi$ 中，由 `lem.assignment-coincidence`，给它们赋值不影响 $\varphi$ 的真假。变元 $z$ 也不出现在 $\varphi$ 中，所以 $z$ 对 $y$ 可自由代入，$\varphi(x,z,p)$ 就是 $\varphi[z/y]$。由 `lem.semantic-substitution`，它在 $x,z$ 取 $d,b$ 时为真，当且仅当 $\varphi(d,b)$。于是按 `def.satisfaction`，$\mathfrak M$ 满足各条公理的含义如下，其中参数取遍所有值。

> 续见 proofs/imp.replacement-forms.3.md
