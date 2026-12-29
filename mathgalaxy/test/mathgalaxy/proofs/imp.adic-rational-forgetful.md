# 底环局部化与完备复形的全子范畴
`imp.adic-rational-forgetful` · 推出 · strong 边 · 根 `../`

`thm.adic-structure-sheaf` 离散 Huber 对的谱与结构层 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `def.discrete-adic-rational-open` 离散有理开集 → `prop.adic-rational-forgetful` 有理局部化遗忘函子的全忠实性

把有理开集写作 $U=U((g_1,\ldots,g_n)/f)$。底环由结构层定理为 $A[1/f]$。先在凝聚态底环模中讨论：反演 $f$ 的函子可写为
$$M[1/f]=\varinjlim(M\xrightarrow{f}M\xrightarrow{f}\cdots).$$
此余极限具有 $A[1/f]$ 的作用，且对任意 $f$ 可逆的模，向它的 $A$-线性映射唯一延拓，因为在局部化模中，$1/f$ 的作用必须是乘 $f$ 的逆。凝聚态模的核、余核由底层凝聚态阿贝尔群形成，滤过余极限正合（`thm.condab-ab`），故反演 $f$ 正合。限制标量也正合，且反演后再作用于 $A[1/f]$-模的余单位是

> 续见 proofs/imp.adic-rational-forgetful.2.md
