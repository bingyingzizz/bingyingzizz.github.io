# 在任意结构中逐条比较公理的含义
`imp.replacement-forms` · 推出 · strong 边 · 根 `../`

`def.satisfaction` 满足关系 + `def.formula` 公式 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `prop.replacement-forms` 替换公理模式的几种形式

- $\mathsf P$：若每个 $d\in M$ 至多有一个 $b$ 使 $\varphi(d,b)$，则对每个 $a\in M$ 都有 $c\in M$ 满足 $c_E=\varphi[a]$。
- $\mathsf T$：对每个 $a\in M$，若每个 $d\in a_E$ 恰有一个 $b$ 使 $\varphi(d,b)$，则有 $c\in M$ 满足 $c_E=\varphi[a]$。
- $\mathsf K$：前提与 $\mathsf T$ 相同，结论改为有 $c\in M$ 满足 $\varphi[a]\subseteq c_E$。
- $\mathsf S$：对每个公式 $\chi(x,p)$ 和每个 $a\in M$，有 $c\in M$ 满足 $c_E=\{d\in a_E:\chi(d)\}$。
- $\mathsf E$：有 $c\in M$ 满足 $c_E=\emptyset$。

以下每次扩充公式所用的 $u,v,z$ 都取新变元，并把 $u,v$ 作为增添的参数。由同样两条引理，原公式的真假不变。

> 续见 proofs/imp.replacement-forms.4.md
