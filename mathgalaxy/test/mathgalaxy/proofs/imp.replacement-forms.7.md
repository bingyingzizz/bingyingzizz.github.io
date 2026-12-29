# 在任意结构中逐条比较公理的含义
`imp.replacement-forms` · 推出 · strong 边 · 根 `../`

`def.satisfaction` 满足关系 + `def.formula` 公式 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `prop.replacement-forms` 替换公理模式的几种形式

**由 $\mathsf K$ 和 $\mathsf S$ 推出 $\mathsf P$。** 同样设 $\varphi$ 处处至多对应一个值，并取 $a\in M$。对公式 $\exists y\,\varphi(x,y,p)$ 用 $\mathsf S$，得到 $a'\in M$，使 $a'_E$ 由 $a_E$ 中有对应值的 $d$ 组成。于是 $\varphi[a']=\varphi[a]$，且 $a'$ 满足 $\mathsf K$ 的前提，故有 $c\in M$ 满足 $\varphi[a]\subseteq c_E$。再以 $y$ 为被筛选的变元，对公式 $\exists x\,(x\in u\wedge\varphi(x,y,p))$ 用 $\mathsf S$，其中 $u$ 取值 $a$，从 $c$ 中筛出 $c'\in M$，满足
$$c'_E=\{b\in c_E:b\in\varphi[a]\}=\varphi[a].$$
这就是 $\mathsf P$ 的结论。∎
