# 良序性 $\implies$ 递归定理
`imp.recursion-wellorder` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `ax.repl` 替换公理模式 + `ax.sep` 分离公理模式 + `def.pair` 有序对 + `def.initial-segment` 良序初始段 → `thm.recursion-wellorder` 超限递归

把定义域为 $W$ 的某个初始段、在该段上满足递归式的函数称为局部解，允许空初始段。

**相容性。** 任意两个局部解在公共定义域上一致。否则取分歧的最小位置 $v$，两者在 $W_{<v}$ 上相同，应用同一个 $G$ 后在 $v$ 处也相同，矛盾。这个论证也给出整个 $W$ 上的唯一性。

> 续见 proofs/imp.recursion-wellorder.2.md
