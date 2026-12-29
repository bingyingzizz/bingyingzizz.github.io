# 在任意结构中逐条比较公理的含义
`imp.replacement-forms` · 推出 · strong 边 · 根 `../`

`def.satisfaction` 满足关系 + `def.formula` 公式 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `prop.replacement-forms` 替换公理模式的几种形式

**由 $\mathsf T$ 和 $\mathsf E$ 推出 $\mathsf P$。** 设每个 $d\in M$ 至多有一个 $b$ 使 $\varphi(d,b)$，并取 $a\in M$。若 $\varphi[a]=\emptyset$，用 $\mathsf E$ 即可。否则取 $d_0\in a_E$ 与 $b_0$ 使 $\varphi(d_0,b_0)$，令
$$\theta(x,y,p,v):\equiv\varphi(x,y,p)\vee\bigl(\neg\exists z\,\varphi(x,z,p)\wedge y=v\bigr),$$
并让 $v$ 取值 $b_0$。若 $d$ 原来有对应的 $b$，使 $\theta(d,\cdot)$ 成立的仍只有它。若原来没有，则只有 $b_0$。故每个 $d\in a_E$ 恰对应一个 $b$，由 $\mathsf T$ 得到 $c$ 满足 $c_E=\theta[a]$。新增的值只可能是 $b_0$，而 $b_0\in\varphi[a]$，所以 $\theta[a]=\varphi[a]$。

> 续见 proofs/imp.replacement-forms.7.md
