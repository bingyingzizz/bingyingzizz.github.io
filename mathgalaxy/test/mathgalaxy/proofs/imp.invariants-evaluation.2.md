# 在单位元求值并用内射消解识别右导出函子
`imp.invariants-evaluation` · 推出 · strong 边 · 根 `../`

`def.invariant-functor` 不变量函子 + `prop.group-ring-action` 群模与群环模的对应 + `def.exact-functor` 正合函子 + `def.group-cohomology` 群上同调 + `def.ext` 扩展群 Ext + `def.resolution` 消解 + `thm.mod-enough-injectives` 足够多内射对象 + `def.adjoint` 伴随函子 → `prop.invariants-evaluation` 不变量函子的表示

取二阶群 $G=\{1,s\}$ 和增广满射 $\mathbb Z[G]\to\mathbb Z$。左正则模的不变量是 $a(1+s)$，其像为 $2\mathbb Z$，而平凡模 $\mathbb Z$ 的每个元素都不变。这一满射取不变量后不再满。

左 $R[G]$-模范畴有足够多内射对象。取 $M$ 的内射消解 $M\to I^\bullet$，上述自然同构逐项应用后与消解微分交换，得到 $\operatorname{Hom}_{R[G]}(R,I^\bullet)\cong (I^\bullet)^G$。取第 $n$ 次上同调，按两个右导出函子的定义即得 Ext 表示。零次由左正合性识别为 $M^G$。

> 续见 proofs/imp.invariants-evaluation.3.md
