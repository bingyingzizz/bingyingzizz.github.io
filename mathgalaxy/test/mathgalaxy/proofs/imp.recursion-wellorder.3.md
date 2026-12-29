# 良序性 $\implies$ 递归定理
`imp.recursion-wellorder` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `ax.repl` 替换公理模式 + `ax.sep` 分离公理模式 + `def.pair` 有序对 + `def.initial-segment` 良序初始段 → `thm.recursion-wellorder` 超限递归

若 $W\setminus D$ 非空，取最小的 $w\in W\setminus D$。此时 $W_{<w}\subseteq D$，$R$ 在该前段上的限制就是一个局部解，与 $w\notin D$ 矛盾。于是 $F=R$ 为所求。

> 证明用替换公理模式收集各位置的唯一取值，不要求事先给出容纳所有可能输出的集合。
