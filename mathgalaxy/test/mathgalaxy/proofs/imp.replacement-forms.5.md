# 在任意结构中逐条比较公理的含义
`imp.replacement-forms` · 推出 · strong 边 · 根 `../`

`def.satisfaction` 满足关系 + `def.formula` 公式 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `prop.replacement-forms` 替换公理模式的几种形式

设 $a$ 与 $\varphi$ 满足 $\mathsf T$ 的前提。令 $\rho$ 为 $x\in u\wedge\varphi(x,y,p)$，并让 $u$ 取值 $a$。若 $d\in a_E$，恰有一个 $b$ 使 $\rho(d,b)$。若 $d\notin a_E$，则没有这样的 $b$。对 $\rho$ 用 $\mathsf P$，由 $\rho[a]=\varphi[a]$ 得到 $\mathsf T$ 的结论，因而也得到 $\mathsf K$ 的结论。

> 续见 proofs/imp.replacement-forms.6.md
