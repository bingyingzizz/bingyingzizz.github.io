# 良序性 $\implies$ 递归定理
`imp.recursion-wellorder` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `ax.repl` 替换公理模式 + `ax.sep` 分离公理模式 + `def.pair` 有序对 + `def.initial-segment` 良序初始段 → `thm.recursion-wellorder` 超限递归

**收集取值。** 用分离公理模式取出 $D\subseteq W$，其中 $w\in D$ 当且仅当 $W_{<w}$ 上存在局部解 $h_w$。由相容性，$h_w$ 唯一。$G(h_w)$ 是确定的集合，所以可由替换公理模式得到函数图
$$R=\{(w,G(h_w)):w\in D\}.$$
这里只在集合 $D$ 上收集取值，无需假设 $G$ 的全部可能输出构成集合。

**延拓。** 若 $w\in D$ 且 $v\prec w$，则 $h_w\upharpoonright W_{<v}$ 见证 $v\in D$，且由唯一性就是 $h_v$。因此 $h_w(v)=G(h_v)=R(v)$。这说明 $D$ 是初始段，$h_w=R\upharpoonright W_{<w}$，且 $R$ 在 $D$ 上满足递归式。

> 续见 proofs/imp.recursion-wellorder.3.md
