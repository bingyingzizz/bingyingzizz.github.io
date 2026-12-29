# 在单位元求值并用内射消解识别右导出函子
`imp.invariants-evaluation` · 推出 · strong 边 · 根 `../`

`def.invariant-functor` 不变量函子 + `prop.group-ring-action` 群模与群环模的对应 + `def.exact-functor` 正合函子 + `def.group-cohomology` 群上同调 + `def.ext` 扩展群 Ext + `def.resolution` 消解 + `thm.mod-enough-injectives` 足够多内射对象 + `def.adjoint` 伴随函子 → `prop.invariants-evaluation` 不变量函子的表示

在 $1$ 处求值把 $\operatorname{Hom}_{R[G]}(R,M)$ 映到 $M^G$，逆映射把 $m$ 送到 $r\mapsto rm$。因为源中 $1$ 在群作用下不变，像必为不变量；反过来，不变量的每个标量倍仍不变，故给出的映射与群作用相容。这两个构造互逆且与模同态交换。对短正合列 $0\to A\to B\to C\to0$，把 $A$ 看成子模，则 $B^G\to C^G$ 的核正是 $A\cap B^G=A^G$，这给出左正合性。

> 续见 proofs/imp.invariants-evaluation.2.md
